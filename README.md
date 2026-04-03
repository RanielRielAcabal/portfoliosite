#  Raniel Riel Acabal Portfolio — Django

A clean, modern, fully admin-editable graphic designer portfolio.  
**Palette:** `#fff1e8` · `#8faadc` · `#2f5da8` · `#0c1f3f`

---

  Project Structure

```
rann/
├── manage.py
├── requirements.txt
├── rannieportfolio/               ← Django project config
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
└── myportfolio/                   ← Main app
    ├── migrations/
    ├── static/
    │   └── portfolio/
    │       ├── css/
    │       │   └── style.css
    │       └── js/
    │           └── main.js
    ├── templates/
    │   ├── base.html
    │   └── home.html
    ├── __init__.py
    ├── admin.py
    ├── apps.py
    ├── models.py
    ├── tests.py
    └── views.py
```

---

## 🖥 Local Setup

### 1. Navigate into the project

```bash
cd rann
```

### 2. Create and activate virtual environment

```bash
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS / Linux
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Create superuser

```bash
python manage.py createsuperuser
```

### 6. Run the dev server

```bash
python manage.py runserver
```

- Portfolio → `http://127.0.0.1:8000`
- Admin → `http://127.0.0.1:8000/admin`

---

##  PythonAnywhere Deployment

### Step 1 — Create a PythonAnywhere account

Go to [https://www.pythonanywhere.com](https://www.pythonanywhere.com) and sign up.

---

### Step 2 — Open a Bash console

Dashboard → **Consoles** → **Bash** → **New console**

---

### Step 3 — Upload the project

**Option A — Git**
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git rann
```

**Option B — ZIP**
1. Zip your local `rann/` folder.
2. Go to **Files** tab → **Upload a file**.
3. In Bash:
```bash
unzip rann.zip
```

---

### Step 4 — Create virtual environment and install packages

```bash
cd rann
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

---

### Step 5 — Migrate and collect static files

```bash
python manage.py makemigrations
python manage.py migrate
python manage.py collectstatic --noinput
python manage.py createsuperuser
```

---

### Step 6 — Update `settings.py` for production

Edit `rannieportfolio/settings.py`:

```python
DEBUG = False

ALLOWED_HOSTS = ['YOUR_USERNAME.pythonanywhere.com']

# Add WhiteNoise AFTER SecurityMiddleware:
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',   # ← add this
    ...
]

# At the bottom:
STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'
```

Generate a new secret key:
```bash
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```
Paste the output as your `SECRET_KEY`.

---

### Step 7 — Create a Web App

1. Go to **Web** tab → **Add a new web app**
2. Choose **Manual configuration**
3. Select **Python 3.11**
4. Click through until the app is created

---

### Step 8 — Set the WSGI file

Click the WSGI file link on the Web tab  
(e.g. `/var/www/YOUR_USERNAME_pythonanywhere_com_wsgi.py`)

Replace **all** its contents with:

```python
import os
import sys

path = '/home/YOUR_USERNAME/rann'
if path not in sys.path:
    sys.path.insert(0, path)

os.environ['DJANGO_SETTINGS_MODULE'] = 'rannieportfolio.settings'

from django.core.wsgi import get_wsgi_application
application = get_wsgi_application()
```

> Replace `YOUR_USERNAME` with your PythonAnywhere username.

---

### Step 9 — Set virtualenv path

On the **Web** tab → **Virtualenv** section, enter:

```
/home/YOUR_USERNAME/rann/.venv
```

---

### Step 10 — Configure Static & Media files

On the **Web** tab → **Static files** section, add:

| URL        | Directory                                      |
|------------|------------------------------------------------|
| `/static/` | `/home/YOUR_USERNAME/rann/staticfiles/`        |
| `/media/`  | `/home/YOUR_USERNAME/rann/media/`              |

---

### Step 11 — Reload and visit

Click the green **Reload** button.

- **Portfolio** → `https://YOUR_USERNAME.pythonanywhere.com`
- **Admin** → `https://YOUR_USERNAME.pythonanywhere.com/admin`

---

## 🗂 Managing Content via Admin

| Model              | What you can edit                                              |
|--------------------|----------------------------------------------------------------|
| **Profile**        | Name, tagline, photo, bio, career interests, all social links  |
| **Skill**          | Skill name, proficiency %, display order                       |
| **Project**        | Title, description, tools (comma-separated), image, links      |
| **Education**      | School, degree, year range, description                        |
| **Contact Message**| Read messages submitted through the contact form               |

---

##  Production Checklist

- [ ] `DEBUG = False`
- [ ] `SECRET_KEY` updated to a strong random value
- [ ] `ALLOWED_HOSTS` set to your domain
- [ ] `collectstatic` run successfully
- [ ] WhiteNoise in `MIDDLEWARE`
- [ ] Superuser created