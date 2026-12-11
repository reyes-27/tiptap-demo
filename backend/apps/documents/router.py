from django.shortcuts import get_object_or_404
from django.core.exceptions import ValidationError
from django.http import HttpResponse
from django.utils.text import slugify
from ninja.router import Router
from ninja import UploadedFile, File, Form
from ninja .errors import HttpError
from .models import Document, DocumentImage
from .schemas import DocumentCreatedOut, DocumentImageOut, DocumentInCK, DocumentListOut, DocumentOut, DocumentIn, DocumentWithImagesIn, DocumentWithImagesOut
from .services import save_document_with_images
from apps.common.schemas import MessageSchema
from apps.common.services import export_pdf
from .throttling import PdfGenerationThrottle
from uuid import UUID

router = Router(tags=['documents'])

@router.get("", response=list[DocumentListOut])
def get_documents(request):
    return Document.objects.all().order_by("-updated_at")

@router.post("/ck/", response=DocumentCreatedOut)
def create_document_ck(request, payload: DocumentInCK):
    print(payload, '-----------------------------')
    document = Document.objects.create(
        title=payload.title,
        content_json={'name':'LALALA'},
        content_html=payload.content_html,
    )

    return {
        "id": document.id,
        "message": "Documento creado exitosamente."
    }


@router.get("/{uuid:document_uuid}/", response=DocumentOut)
def get_document(request, document_uuid: UUID):
    return get_object_or_404(Document, id=document_uuid)


@router.post("", response=DocumentCreatedOut)
def create_document(request, payload: DocumentIn):
    document = Document.objects.create(
        title=payload.title,
        content_json=payload.content_json,
        content_html=payload.content_html,
    )

    return {
        "id": document.id,
        "message": "Documento creado exitosamente."
    }

@router.put("/{uuid:document_uuid}/", response=MessageSchema)
def update_document(
    request,
    document_uuid: UUID,
    payload: DocumentIn
):
    document = get_object_or_404(Document, id=document_uuid)

    document.title = payload.title
    document.content_json = payload.content_json
    document.content_html = payload.content_html

    document.save()

    return {
        "message": f"El documento {document.title} fue actualizado exitosamente."
    }

@router.delete("/{uuid:document_uuid}/", response=MessageSchema)
def delete_document(request, document_uuid: UUID):
    document = get_object_or_404(Document, id=document_uuid)

    title = document.title
    document.delete()

    return {
        "message": f"El documento {title} fue eliminado exitosamente."
    }

@router.get(
    "/{uuid:document_uuid}/generate_pdf/",
    throttle=[PdfGenerationThrottle("3/m")]
)
def generate_pdf(request, document_uuid: UUID):
    document = get_object_or_404(Document, id=document_uuid)

    filename = (
        f"{slugify(document.title)}-"
        f"{document.updated_at:%Y%m%d}.pdf"
    )

    response = HttpResponse(
        export_pdf(document),
        content_type="application/pdf"
    )

    response["Content-Disposition"] = (
        f'attachment; filename="{filename}"'
    )

    return response

@router.post('{uuid:document_uuid}/upload_images', response=DocumentImageOut)
def upload_images(request, file:File[UploadedFile], document_uuid:UUID):
    from .services import sync_html_images
    from PIL import Image as PillowImage
    
    document = get_object_or_404(Document, pk=document_uuid)

    IMAGE_EXTENSIONS = {"JPEG": "jpg", "PNG": "png", "WEBP": "webp"}
    MAX_IMAGE_SIZE = 10*1024*1024
    if file.size == 0 | file.size > MAX_IMAGE_SIZE:
        raise HttpError(400, 'La imagen debe pesar entre 1 byte y 10 MB.')
    image = PillowImage.open(file)
    if image.get_format_mimetype() not in IMAGE_EXTENSIONS:
        raise HttpError(400, "Sube una imagen JPEG, PNG o WebP válida.")
    
    document_image = DocumentImage.objects.create(
        image=file,
        document=document,
    )
    sync_html_images(document.content_html, file)

    return {
        'message': f'{request.build_absolute_uri(document_image.image.url)}'
    }


@router.post("/with-images/", response=DocumentWithImagesOut)
def save_document(
    request,
    payload: Form[DocumentWithImagesIn],
    images: File[list[UploadedFile] | None] = None,
):
    try:
        return save_document_with_images(
            request,
            title=payload.title,
            html=payload.content_html,
            files=images or [],
        )
    except ValidationError as error:
        raise HttpError(400, error.messages[0]) from error


@router.post("/{uuid:document_uuid}/with-images/", response=DocumentWithImagesOut)
def edit_document_with_images(
    request,
    document_uuid: UUID,
    payload: Form[DocumentWithImagesIn],
    images: File[list[UploadedFile] | None] = None,
):
    document = get_object_or_404(Document, pk=document_uuid)
    try:
        return save_document_with_images(
            request,
            document=document,
            title=payload.title,
            html=payload.content_html,
            files=images or [],
        )
    except ValidationError as error:
        raise HttpError(400, error.messages[0]) from error
