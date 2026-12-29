# Project Usage Guide

## Step 1: Set Up the Development Environment

First, make sure you have installed Python and MySQL, and created a virtual environment. If not, follow the setup guide [here](https://docs.tinnguyen.site/docs/SPNC/HuongDanCaiDat).

## Step 2: Install Dependencies and Run Migrations

Open a terminal inside the project directory and install the required packages:

```bash
pip install -r requirements.txt
```

Then initialize the database schema by applying migrations:

```bash
python manage.py migrate
```

## Step 3: Create a Superuser

To manage site data, create a superuser account:

```bash
python manage.py createsuperuser
```

Enter the requested details when prompted.

## Step 4: Start the Django Server

Launch the development server:

```bash
python manage.py runserver
```

Open your browser and visit `http://127.0.0.1:8000/` to view the project homepage.

## Step 5: Access the Admin Panel

Log in with your superuser credentials at `http://127.0.0.1:8000/admin/`. From here, you can manage data, user accounts, and other project settings.

## Step 6: Explore the Features

Your project may include features such as login, registration, post management, media uploads, and more. Explore each section to understand how it works and make the most of the built-in functionality.

## Step 7: Customize the Project (Optional)

To tailor the project to your needs, open `settings.py` and adjust the configuration accordingly. You can also add or modify apps, templates, and static files as needed.

## Conclusion

Congratulations! You have completed the setup and usage workflow for the project. Feel free to keep exploring, customizing, and expanding it to fit your goals—and don't hesitate to share your experience or ask questions in the community. Good luck!
