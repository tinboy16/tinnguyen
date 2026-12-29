# Deploying Django with MySQL Using Docker

## Prerequisites
1. **Install Docker and Docker Compose**: Make sure both Docker and Docker Compose are installed on your machine.
2. **Django Application Source Code**: Clone or download your Django project source code from your repository.

## Step 1: Create a `Dockerfile`
Create a file named `Dockerfile` in the root directory of your Django project with the following content:

```dockerfile
# Dockerfile
FROM python:3.8

ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

WORKDIR /app

COPY requirements.txt /app/
RUN pip install --upgrade pip && pip install -r requirements.txt

COPY . /app/
```

## Step 2: Create a `docker-compose.yml` File
Create a `docker-compose.yml` file in the root directory with the following content:

```yaml
version: '3'

services:
  web:
    build: .
    command: python manage.py runserver 0.0.0.0:8000
    volumes:
      - .:/app
    ports:
      - "8000:8000"
    depends_on:
      - db

  db:
    image: mysql:latest
    environment:
      MYSQL_DATABASE: 'your_db_name'
      MYSQL_USER: 'your_db_user'
      MYSQL_PASSWORD: 'your_db_password'
      MYSQL_ROOT_PASSWORD: 'your_root_password'
    ports:
      - "3306:3306"
```

Replace `your_db_name`, `your_db_user`, `your_db_password`, and `your_root_password` with your actual MySQL credentials.

## Step 3: Create `requirements.txt`
Create a `requirements.txt` file in the root directory listing the required Python dependencies for Django:

```plaintext
Django==5
mysqlclient==2.0.3
```

## Step 4: Build and Start the Application
Open a terminal, navigate to the folder containing your `Dockerfile` and `docker-compose.yml`, and run:

```bash
docker-compose up --build
```


## Step 5: Configure Django `settings.py`

Open `settings.py` inside your Django project's `your_project_name` directory and update the database settings:

```python
# settings.py

# ...

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'your_db_name',
        'USER': 'your_db_user',
        'PASSWORD': 'your_db_password',
        'HOST': 'db',
        'PORT': '3306',
    }
}

# ...
```

Make sure `your_db_name`, `your_db_user`, and `your_db_password` match the values configured in `docker-compose.yml`.

## Step 6: Run Migrations and Create a Superuser

After updating the database configuration, apply migrations to create the database tables:

```bash
docker-compose exec web python manage.py migrate
```

Then create a superuser to access the Django admin panel:

```bash
docker-compose exec web python manage.py createsuperuser
```

Enter the required details when prompted.

## Step 7: Run the Application

Once configured, start your Django stack:

```bash
docker-compose up
```

Visit [http://localhost:8000/admin](http://localhost:8000/admin) and log in with the superuser account you created to verify the Django admin interface.

Your Django application is now running with MySQL inside Docker!


# Adding phpMyAdmin for MySQL in Docker Compose

## Step 8: Add the `phpmyadmin` Service to `docker-compose.yml`

Open `docker-compose.yml` and add the `phpmyadmin` service:

```yaml
version: '3'

services:
  web:
    build: .
    command: python manage.py runserver 0.0.0.0:8000
    volumes:
      - .:/app
    ports:
      - "8000:8000"
    depends_on:
      - db

  db:
    image: mysql:latest
    environment:
      MYSQL_DATABASE: 'your_db_name'
      MYSQL_USER: 'your_db_user'
      MYSQL_PASSWORD: 'your_db_password'
      MYSQL_ROOT_PASSWORD: 'your_root_password'
    ports:
      - "3306:3306"

  phpmyadmin:
    image: phpmyadmin/phpmyadmin
    environment:
      PMA_ARBITRARY: 1
      PMA_HOST: db
      PMA_USER: 'your_db_user'
      PMA_PASSWORD: 'your_db_password'
    ports:
      - "8080:80"
    depends_on:
      - db
```

Ensure `your_db_user` and `your_db_password` match the credentials defined in the `db` service.

## Step 9: Start phpMyAdmin

Rebuild and start the stack with Docker Compose:

```bash
docker-compose up --build
```

## Step 10: Access phpMyAdmin

Open your browser and go to [http://localhost:8080](http://localhost:8080). Log in with your MySQL credentials to manage your database through phpMyAdmin's web interface.

You have now successfully integrated phpMyAdmin into your Docker Compose setup to manage your Django application's MySQL database!
