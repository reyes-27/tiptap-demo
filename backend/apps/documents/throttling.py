from ninja.throttling import AnonRateThrottle

class PdfGenerationThrottle(AnonRateThrottle):
    scope='pdf_generation'