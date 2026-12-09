from django.shortcuts import get_object_or_404
from django.http import HttpResponse
from django.utils.text import slugify
from ninja.router import Router
from .models import Document
from .schemas import DocumentCreatedOut, DocumentInCK, DocumentListOut, DocumentOut, DocumentIn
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

@router.delete("/{document_uuid}/", response=MessageSchema)
def delete_document(request, document_uuid: UUID):
    document = get_object_or_404(Document, id=document_uuid)

    title = document.title
    document.delete()

    return {
        "message": f"El documento {title} fue eliminado exitosamente."
    }

@router.get(
    "/{document_uuid}/generate_pdf/",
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