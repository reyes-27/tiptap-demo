from uuid import UUID
from .models import (
    Business,
    BusinessContact,
    BusinessCategory
    )
from ninja.router import Router
from django.db.models import Prefetch
from django.db import transaction
from .schemas import (
    ShortBusinessOut,
    BusinessFilter,
    BusinessIn,
    BusinessCategoryOut,
    BusinessCategoryIn,
)
from ninja import Query
from ninja.throttling import AnonRateThrottle
from apps.common.schemas import MessageSchema


# Create your views here.

router = Router(tags=['businesses'])


@router.get('/', response=list[ShortBusinessOut], throttle=[AnonRateThrottle('20/m')])
def get_businesses(request, filters:Query[BusinessFilter]):
    
    businesses = Business.objects.prefetch_related('categories')
    if filters:
        businesses = filters.filter(businesses).distinct()
    return businesses

@router.post('/', response=MessageSchema)
def create_business(request, payload:BusinessIn):
    with transaction.atomic():

        categories = BusinessCategory.objects.filter(
            id__in=payload.categories
        )
        print(categories, '---------------------------------')
        business = Business.objects.create(
            name=payload.name,
            description=payload.description,
            status=payload.status,
        )
        business.categories.add(*categories)
        BusinessContact.objects.create(
            email = payload.contact.email,
            phone = payload.contact.phone,
            business = business
        )
    return {
        "message":'La empresa fue creada con exito'
    }

@router.get('categories/', response=list[BusinessCategoryOut])
def list_categories(request):
    return BusinessCategory.objects.all()

@router.post('categories/', response=MessageSchema)
def create_category(request, payload:BusinessCategoryIn):
    BusinessCategory.objects.create(name=payload.name)
    return{
        'message':'La categoria fue creada exitosamente'
    }