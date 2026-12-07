from apps.common.models import BaseModel
from django.db import models
from django.core.validators import RegexValidator
from django.utils.text import slugify


class BusinessContact(BaseModel):
    email = models.EmailField()
    phone = models.CharField(max_length=15, validators=[RegexValidator(r'^\+?[1-9]\d{1,14}$')])
    business = models.OneToOneField(
        'Business',
        on_delete=models.CASCADE,
        related_name='contact',
        )
    
class BusinessCategory(BaseModel):
    name = models.CharField(max_length=100)
    slug = models.SlugField()
    businesses = models.ManyToManyField('Business', related_name='categories')

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        return super().save(*args, **kwargs)

class BusinessStatusChoices(models.TextChoices):
    ACTIVE = 'AC', 'Activa'
    INACTIVE = 'IN', 'Inactiva'
    PENDIND = 'PE', 'Pendiente'
    WAITING = 'WA', 'Esperando permisos'

class Business(BaseModel):
    name = models.CharField(max_length=255)
    description = models.TextField()
    slug = models.SlugField()
    status = models.CharField(
        max_length=30, 
        choices=BusinessStatusChoices.choices, 
        default=BusinessStatusChoices.ACTIVE,
        )
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        return super().save(*args, **kwargs)