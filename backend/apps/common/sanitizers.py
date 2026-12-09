import nh3
from django.conf import settings

def sanitize_html(html:str)->str:


    return nh3.clean(
        html=html,
        tags=settings.NH3_ALLOWED_TAGS,
        clean_content_tags=settings.NH3_CLEAN_CONTENT_TAGS,
        attributes=settings.NH3_ALLOWED_ATTRIBUTES,
        filter_style_properties=settings.NH3_ALLOWED_STYLES,
        url_schemes=settings.NH3_ALLOWED_URL_SCHEMES,
        allowed_classes=settings.NH3_ALLOWED_CLASSES,
        strip_comments=True
    )
 
