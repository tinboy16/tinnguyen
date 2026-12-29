# Guide to Setting Up Django with MySQL and Visual Studio Code

## Introduction

In this guide, we will set up a Django development environment using a MySQL database and Visual Studio Code as our IDE. Follow these step-by-step instructions to get started with Django.

## Step 1: Install Python

Visit the official Python website (https://www.python.org/) and download the latest release. During installation, be sure to check the **"Add Python to PATH"** option so you can run Python from any directory in the command line.

## Step 2: Install MySQL

Download and install MySQL from the official website (https://dev.mysql.com/downloads/). Follow the setup wizard and configure a password for the `root` user.

## Step 3: Install MySQL Connector

Use `pip` to install the MySQL Connector for Python by running the following command in your terminal:

```bash
pip install mysql-connector-python
```

## Step 4: Create a Virtual Environment (Optional)

Create a virtual environment to isolate your project's dependencies. Open a terminal in your project directory and run:

```bash
python -m venv venv
```

Activate the virtual environment:

- On Windows:

```bash
.\venv\Scripts\activate
```

- On macOS/Linux:

```bash
source venv/bin/activate
```

## Step 5: Install Django

With the virtual environment activated, install Django by running:

```bash
pip install django
```

## Step 6: Create a New Django Project

Run the following command to scaffold a new project:

```bash
django-admin startproject projectname
```

## Step 7: Install `mysqlclient`

Install `mysqlclient` so Django can connect to MySQL:

```bash
pip install mysqlclient
```

## Step 8: Configure the Database

Open `settings.py` inside your Django project directory and update the `DATABASES` configuration as follows:

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'your_db_name',
        'USER': 'your_db_user',
        'PASSWORD': 'your_password',
        'HOST': 'localhost',
        'PORT': '3306',
    }
}
```

## Step 9: Run Migrations and Create a Superuser

Run the following command to create the required database tables:

```bash
python manage.py migrate
```

Create an administrator account with:

```bash
python manage.py createsuperuser
```

## Step 10: Run the Django Development Server

Start the local server with:

```bash
python manage.py runserver
```

## Step 11: Verify in Your Browser

Open your browser and navigate to `http://127.0.0.1:8000/` to view your Django project's home page.

You have now installed and configured a Django project with MySQL using Visual Studio Code. Double-check each step to confirm everything is running smoothly.

## Libraries Used

1. **asgiref (3.7.2):**
   - Asynchronous Server Gateway Interface (ASGI) provides asynchronous handling capabilities for Django web applications. The `asgiref` library enables support for WebSockets and other async features.

2. **Django (5.0):**
   - Django is a powerful Python web framework designed for building high-quality, maintainable web applications. It includes an ORM (Object-Relational Mapping), an admin interface, form handling, and many built-in features that streamline web development.

3. **django-cors-headers (4.3.1):**
   - Handles Cross-Origin Resource Sharing (CORS) in Django applications, allowing you to manage requests from different domains and avoid same-origin policy issues.

4. **django-crispy-forms (1.9.2):**
   - Makes it easy to customize and style Django forms. It integrates with Bootstrap CSS to enhance form UI without writing verbose HTML and CSS by hand.

5. **django-filter (23.5):**
   - Provides tools for filtering QuerySets in Django, making it straightforward to build flexible search and filtering interfaces.

6. **gunicorn (21.2.0):**
   - Gunicorn is a Python WSGI HTTP server used to deploy Django applications in production, offering strong performance and scalability.

7. **mysqlclient (2.2.0):**
   - A MySQL database driver for Django that enables fast, native communication with MySQL databases.

8. **packaging (23.2):**
   - Provides core utilities for parsing and managing Python package versions and specifiers.

9. **Pillow (8.3.2):**
   - A friendly fork of PIL (Python Imaging Library) that adds robust image processing capabilities—such as thumbnails and resizing—to Django applications.

10. **pytz (2023.3.post1):**
    - Brings the Olson timezone database into Python for accurate cross-platform timezone calculations.

11. **sqlparse (0.4.4):**
    - A non-validating SQL parser for Python, useful for formatting, splitting, and inspecting SQL statements.

12. **typing-extensions (4.8.0):**
    - Backports and experimental type system extensions for Python's `typing` module, supporting static type checking.

13. **whitenoise (6.6.0):**
    - Simplifies static file serving in Django applications by serving compressed, cache-friendly static assets directly from the web app.


## Step 12: Install Additional Libraries

Create a `requirements.txt` file in your project root and add the following packages:

```plaintext
asgiref==3.7.2
Django==5.0
django-cors-headers==4.3.1
django-crispy-forms==1.9.2
django-filter==23.5
gunicorn==21.2.0
mysqlclient==2.2.0
packaging==23.2
Pillow==8.3.2
pytz==2023.3.post1
sqlparse==0.4.4
typing-extensions==4.8.0
whitenoise==6.6.0
```

Install all packages from `requirements.txt`:

```bash
pip install -r requirements.txt
```

## Step 13: Register Libraries in `settings.py`

Open `settings.py` in your project folder and add the new apps to `INSTALLED_APPS`:

```python
INSTALLED_APPS = [
    # ...
    'django_cors_headers',
    'crispy_forms',
    'django_filters',
    # ...
]
```

## Step 14: Configure Specific Libraries

Depending on your project requirements, configure individual packages in `settings.py` as shown below:

### 1. django-cors-headers:

Add to `MIDDLEWARE` in `settings.py`:

```python
MIDDLEWARE = [
    # ...
    'corsheaders.middleware.CorsMiddleware',
    # ...
]
```

### 2. django-crispy-forms:

Ensure it is listed in `INSTALLED_APPS` in `settings.py`:

```python
INSTALLED_APPS = [
    # ...
    'crispy_forms',
    # ...
]
```

Set the template pack:

```python
CRISPY_TEMPLATE_PACK = 'bootstrap4'
```

### 3. whitenoise:

Add to `MIDDLEWARE` in `settings.py`:

```python
MIDDLEWARE = [
    # ...
    'whitenoise.middleware.WhiteNoiseMiddleware',
    # ...
]
```

Add the following at the bottom of `settings.py`:

```python
STATIC_URL = '/static/'
STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'
```
