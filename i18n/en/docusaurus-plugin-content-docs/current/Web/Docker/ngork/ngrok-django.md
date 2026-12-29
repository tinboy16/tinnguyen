# Guide to Using Ngrok with Django

Ngrok is a powerful networking tool that lets you expose your local Django application to the public Internet. Below is a step-by-step guide to using Ngrok with Django.

## Step 1: Set Up Django

1. If you haven't installed Django yet, install it with `pip`:

    ```bash
    pip install django
    ```

2. Create a new Django project:

    ```bash
    django-admin startproject myproject
    ```

3. Navigate into the project directory:

    ```bash
    cd myproject
    ```

4. Start the Django development server to confirm everything works:

    ```bash
    python manage.py runserver
    ```

## Step 2: Install Ngrok

1. Download [Ngrok](https://ngrok.com/download) and extract the archive.

2. Move the `ngrok` executable to a convenient folder (or add it to your system `PATH`).

## Step 3: Expose Your Django App Using Ngrok

1. Open a terminal or Command Prompt.

2. Navigate to the folder containing the `ngrok` executable.

3. Make sure your Django server is running:

    ```bash
    python manage.py runserver
    ```

4. In a new terminal window, run the following command to expose port 8000:

    ```bash
    ./ngrok http 8000
    ```

    On Windows, use `ngrok.exe` instead of `./ngrok`.

5. Ngrok will generate public forwarding URLs (HTTP and HTTPS) accessible from anywhere.

6. Copy the forwarding URL displayed in your terminal output to share your local Django application with others.

**Notes:**
- To use HTTPS and advanced features, [sign up for a free Ngrok account](https://dashboard.ngrok.com/signup) to obtain an authtoken. You can also protect your tunnel with basic authentication using `./ngrok http --auth="your_username:your_password" 8000`.
- To stop Ngrok, simply press `Ctrl + C` in the terminal.

You can now easily share and test your local Django application over the Internet using Ngrok.
