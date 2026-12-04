from ninja import NinjaAPI
from apps.documents.router import router as documents_router

api = NinjaAPI(
    title='TipTap Demo',
    version='1.0.0',
    description='TipTap Showcase for rich content edition and PDF generation.'
    )

api.add_router('documents/', documents_router)