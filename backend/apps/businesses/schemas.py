from uuid import UUID
from typing import Literal, Annotated
from ninja import (
    Schema,
    ModelSchema,
    FilterSchema,
    FilterLookup,
    )
from .models import (
    BusinessCategory,
    BusinessContact,
    Business,
)

class BusinessFilter(FilterSchema):
    status : Literal['AC', 'IN', 'PE', 'WA'] | None = None
    categories: Annotated[
        list[UUID] | None,
        FilterLookup(
            'categories__id__in'
        )
    ] = None



class BusinessCategoryOut(ModelSchema):
    class Meta:
        model = BusinessCategory
        fields = '__all__'

class BusinessContactOut(ModelSchema):
    class Meta:
        model = BusinessContact
        fields = '__all__'

class BusinessSchemaOut(ModelSchema):
    categories : list[BusinessCategoryOut]
    contact : BusinessContactOut
    class Meta:
        model = Business
        fields = '__all__'

class ShortBusinessOut(ModelSchema):
    categories : list[BusinessCategoryOut]
    class Meta:
        model = Business
        fields = '__all__'

#IN

class BusinessContactIn(Schema):
    email: str
    phone: str

class BusinessCategoryIn(Schema):
    name: str

class BusinessIn(Schema):
    name: str
    description: str
    status: Literal['AC', 'IN', 'PE', 'WA'] | None = None
    contact: BusinessContactIn
    categories: list[UUID]