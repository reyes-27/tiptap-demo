from datetime import datetime
from uuid import UUID

from ninja import ModelSchema, Schema
from .models import Document
from pydantic import field_validator
from apps.common.sanitizers import sanitize_html

class DocumentListOut(Schema):
    id: UUID
    title: str
    created_at: datetime
    updated_at: datetime

class DocumentCreatedOut(Schema):
    id: UUID
    message: str

class DocumentOut(ModelSchema):
    class Meta:
        model=Document
        fields = '__all__'

class DocumentIn(Schema):
    title: str
    content_json: dict
    content_html: str

    @field_validator('content_html')
    @classmethod
    def sanitize_content_html(cls, html:str) -> str:
        return sanitize_html(html=html)

class DocumentInCK(Schema):
    title:str
    content_html:str
    @field_validator('content_html')
    @classmethod
    def sanitize_content_html(cls, html:str) -> str:
        return sanitize_html(html=html)
    
class DocumentWithImagesIn(Schema):
    title: str
    content_html: str


class DocumentWithImagesOut(DocumentWithImagesIn):
    id: UUID


class DocumentImageOut(Schema):
    id: UUID
    url: str
