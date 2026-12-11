from django.db import models
from ..common.models import BaseModel


class Document(BaseModel):
    title = models.CharField(max_length=155)
    content_json = models.JSONField()
    content_html = models.TextField()

def documents_dir(instance, filename):
    return f'documents/{instance.document.id}/{filename}'

class DocumentImage(BaseModel):
    image = models.ImageField(upload_to=documents_dir)
    document = models.ForeignKey(Document, related_name='document', on_delete=models.CASCADE)
    width = models.CharField(max_length=10, blank=True, null=True)
    height = models.CharField(max_length=10, blank=True, null=True)

 