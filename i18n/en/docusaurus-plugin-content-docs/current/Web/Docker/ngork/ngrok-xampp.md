# Guide to Using Ngrok with XAMPP

## Introduction

Ngrok is a networking tool that exposes local applications to the public Internet, making development and testing much easier. In this guide, you will learn how to use Ngrok alongside XAMPP to publish your local web application.

## Step 1: Install XAMPP

1. Download and install [XAMPP](https://www.apachefriends.org/index.html) following the instructions on the official website.

2. Open the XAMPP Control Panel and start **Apache** to launch your local web server.

## Step 2: Download and Install Ngrok

1. Download [Ngrok](https://ngrok.com/download) for your operating system.

2. Extract the downloaded archive and place the `ngrok` executable in a convenient directory.

## Step 3: Expose Your XAMPP Application with Ngrok

1. Open a terminal or Command Prompt.

2. Navigate to the directory containing the `ngrok` executable.

3. Run the following command to expose your XAMPP server on port 80:

   ```bash
   ./ngrok http 80
   ```

   On Windows, use `ngrok.exe` instead of `./ngrok`.

4. Ngrok will generate public forwarding URLs (HTTP and HTTPS) that can be accessed from anywhere.

5. Check the forwarding URL printed in your terminal—you can share this link so others can access your local XAMPP web app.

**Notes:**
- To use HTTPS and custom features, [sign up for an Ngrok account](https://dashboard.ngrok.com/signup) to get your authtoken. You can also protect your link with a username and password using `./ngrok http --auth="your_username:your_password" 80`.
- To stop Ngrok, simply press `Ctrl + C` in the terminal.

With Ngrok, you can effortlessly expose your local XAMPP web projects to the Internet for demos and testing.
