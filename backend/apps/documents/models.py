from django.db import models
from ..common.models import BaseModel


class Document(BaseModel):
    title = models.CharField(max_length=155)
    content_json = models.JSONField()
    content_html = models.TextField()