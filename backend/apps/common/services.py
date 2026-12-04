from weasyprint import HTML
from weasyprint.text.fonts import FontConfiguration
from django.template.loader import render_to_string
def export_pdf(instance):

    html = render_to_string('pdf.html', context={instance._meta.model_name:instance})
    fonts= FontConfiguration()
    pdf = HTML(string=html).write_pdf(presentational_hints=True, font_config=fonts)
    return pdf