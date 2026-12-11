from bs4 import BeautifulSoup
from django.core.exceptions import ValidationError
from django.db import transaction
from django.forms.fields import ImageField

from apps.documents.models import Document, DocumentImage
from apps.common.sanitizers import sanitize_html


def sync_html_images(request, document):
    soup = BeautifulSoup(document.content_html, 'html.parser')

    uploads_by_url ={
        request.build_absolute_uri(document_image.image.url):document_image.id
        for document_image in DocumentImage.objects.filter(document=document)
    }
    images = []
    for tag in soup.select('img[src]'):
        src=tag['src']
        upload_id = uploads_by_url.get(request.build_absolute_uri(src))
        images.append({
            'src':src,
            'source': 'uploaded' if upload_id else 'linked',
            'upload_id':upload_id
        })
    return images

def save_document_with_images(request, *, title, html, files, document=None):
    soup = BeautifulSoup(html, "html.parser")
    previews = {}

    for img in soup.select('img[src^="blob:"]'):
        previews.setdefault(img["src"], []).append(img)

    if len(files) != len(previews):
        raise ValidationError("Las imágenes adjuntas no coinciden con el documento.")

    files = [ImageField().clean(file) for file in files]

    with transaction.atomic():
        if document is None:
            document = Document.objects.create(
                title=title,
                content_html="",
                content_json={"type": "doc", "content": [{"type": "paragraph"}]},
            )

        for tags, file in zip(previews.values(), files, strict=True):
            upload = DocumentImage.objects.create(document=document, image=file)
            url = request.build_absolute_uri(upload.image.url)

            for img in tags:
                img["src"] = url

        document.title = title
        document.content_html = sanitize_html(str(soup))
        document.save(update_fields=["title", "content_html", "updated_at"])

    return document
