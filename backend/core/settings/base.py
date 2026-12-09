from pathlib import Path
import environ

BASE_DIR = Path(__file__).resolve().parent.parent.parent

env = environ.Env(
    DEBUG=(bool, False),
)

environ.Env.read_env(BASE_DIR/'.env')

SECRET_KEY = env('SECRET_KEY')

DEBUG = env('DEBUG')

ALLOWED_HOSTS = env.list('ALLOWED_HOSTS', default=['*'])

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'corsheaders',
    'ninja',
    'apps.documents.apps.DocumentsConfig',
    'apps.businesses.apps.BusinessesConfig',

]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'core.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [BASE_DIR/'templates'],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'core.wsgi.application'


DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

AUTH_PASSWORD_VALIDATORS = [
    {
        'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator',
    },
]


LANGUAGE_CODE = 'en-us'

TIME_ZONE = 'UTC'

USE_I18N = True

USE_TZ = True


STATIC_URL = 'static/'


MAILERS = {
    'default': {
        'BACKEND': 'django.core.mail.backends.console.EmailBackend',
    },
}
MEDIA_URL = "/media/"
MEDIA_ROOT = BASE_DIR / "media"

NH3_ALLOWED_TAGS = {
    "p", "br", "span", "div",

    "h1", "h2", "h3", "h4", "h5", "h6",

    "strong", "b", "em", "i",
    "u", "s", "strike", "del",
    "sub", "sup", "mark",

    "ul", "ol", "li",

    "blockquote", "pre", "code", "hr",

    "a",

    "img", "figure", "figcaption",

    "table", "thead", "tbody", "tfoot",
    "tr", "td", "th", "colgroup", "col",
}

NH3_ALLOWED_ATTRIBUTES = {
    "*": {"style"},

    "a": {"href", "title"},

    "img": {
        "src", "alt", "title",
        "width", "height",
    },

    "ol": {"start"},

    "ul": {"data-type"},

    "li": {"data-type", "data-checked"},

    "td": {"colspan", "rowspan", "data-colwidth"},

    "th": {"colspan", "rowspan", "data-colwidth"},

    "col": {"width", "span"},
}

NH3_ALLOWED_CLASSES = {
    "figure": {
        "image",
        "image_resized",
        "image-style-side",
        "image-style-align-left",
        "image-style-align-center",
        "image-style-align-right",
        "table",
    },
    "img": {
        "image-inline",
    },
}

NH3_ALLOWED_STYLES = {
    "color",
    "background-color",
    "font-size",
    "font-family",
    "font-weight",
    "font-style",
    "text-decoration",
    "text-align",
    "line-height",

    "width",
    "height",
    "min-width",
    "max-width",

    "vertical-align",
    "border-color",
    "border-width",
    "border-style",
    "border-radius",
    "padding",
    "padding-top",
    "padding-right",
    "padding-bottom",
    "padding-left",
    "margin-top",
    "margin-bottom",
}

NH3_ALLOWED_URL_SCHEMES = {
    "https",
    "http",
    "mailto",
}

NH3_CLEAN_CONTENT_TAGS = {
    "script",
    "style",
    "iframe",
    "object",
    "embed",
    "svg",
}

NH3_ALLOWED_STYLES.update({
    # Layout
    "display",
    "float",
    "clear",
    "overflow",
    "overflow-x",
    "overflow-y",
    "box-sizing",

    # Dimensions
    "min-height",
    "max-height",

    # Spacing
    "margin",
    "margin-left",
    "margin-right",

    # Typography
    "text-transform",
    "text-indent",
    "letter-spacing",
    "word-spacing",
    "white-space",
    "word-break",
    "overflow-wrap",
    "text-decoration-color",
    "text-decoration-style",

    # Borders
    "border",
    "border-top",
    "border-bottom",
    "border-left",
    "border-right",

    # Flexbox
    "flex",
    "flex-direction",
    "flex-wrap",
    "flex-grow",
    "flex-shrink",
    "flex-basis",
    "justify-content",
    "align-items",
    "align-self",
    "align-content",
    "gap",
    "row-gap",
    "column-gap",

    # Grid
    "grid-template-columns",
    "grid-template-rows",
    "grid-column",
    "grid-row",

    # Images
    "object-fit",
    "object-position",

    # Tables
    "border-collapse",
    "border-spacing",
    "table-layout",
    })

NH3_ALLOWED_TAGS.update({
        "article",
        "section",
        "aside",
        "header",
        "footer",
        "main",
        "address",
        "small",
        "dl",
        "dt",
        "dd",
        "caption",
    })