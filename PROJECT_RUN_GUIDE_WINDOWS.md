# Support Ticket Management System
## Windows + VS Code Run Guide

This guide explains how to open and run the project again after closing VS Code or restarting the computer.

## Project folders

The project contains two parts:

```text
backend   Django REST API and SQLite database
frontend  React and Vite user interface
```

The project folder should look similar to:

```text
support-ticket-management-system-main/
├── backend/
├── frontend/
├── README.md
└── screenshots/
```

## First-time setup only

Follow this section only if the project has never been set up on the computer.

### 1. Open the project in VS Code

Open VS Code and select **File → Open Folder**. Choose the main project folder:

```text
D:\my nb project\support-ticket-management-system-main\support-ticket-management-system-main
```

### 2. Open a terminal

Select **Terminal → New Terminal**.

### 3. Go to the backend folder

```powershell
cd "D:\my nb project\support-ticket-management-system-main\support-ticket-management-system-main\backend"
```

### 4. Create the Python virtual environment

```powershell
py -m venv .venv
```

### 5. Allow scripts for this terminal session

Run this if PowerShell blocks activation:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

### 6. Activate the virtual environment

```powershell
.\.venv\Scripts\Activate.ps1
```

The terminal should begin with:

```text
(.venv)
```

### 7. Install backend dependencies

```powershell
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### 8. Create the database tables

```powershell
python manage.py migrate
```

### 9. Create demo accounts and sample tickets

```powershell
python manage.py seed_data
```

The seed command is safe to run again. It creates or updates the demo accounts and sample tickets.

### 10. Install frontend dependencies

Open a second VS Code terminal and run:

```powershell
cd "D:\my nb project\support-ticket-management-system-main\support-ticket-management-system-main\frontend"
npm.cmd install
```

The first-time setup is now complete.

## Starting the project again

Use two terminals: one for Django and one for React.

### Terminal 1: Start the backend

Open a new terminal and run:

```powershell
cd "D:\my nb project\support-ticket-management-system-main\support-ticket-management-system-main\backend"
```

Activate the environment:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

Start Django:

```powershell
python manage.py runserver
```

Keep this terminal open. The backend should run at:

```text
http://127.0.0.1:8000/
```

### Terminal 2: Start the frontend

Open a second terminal and run:

```powershell
cd "D:\my nb project\support-ticket-management-system-main\support-ticket-management-system-main\frontend"
npm.cmd run dev
```

The frontend should run at:

```text
http://localhost:3000/
```

Open `http://localhost:3000/` in the browser.

## Demo login accounts

Regular user:

```text
Username: demo
Password: User123!
```

Administrator:

```text
Username: admin
Password: Admin123!
```

## Recommended demonstration flow

1. Open `http://localhost:3000/`.
2. Log in as `demo`.
3. Create a new support ticket.
4. View the ticket in the user dashboard.
5. Log out.
6. Log in as `admin`.
7. Open the administrator dashboard.
8. Search or filter tickets.
9. Change a ticket status.
10. Log out.

## Important notes

- Keep both the backend and frontend terminals running.
- Do not close either terminal while demonstrating the application.
- Run `seed_data` only when demo accounts or sample tickets are missing. It is not required every time.
- Do not run `npm install` every time. Run it again only if dependencies were removed or `package.json` changed.
- Do not run `py -m venv .venv` again if the `.venv` folder already exists.
- The local database is stored at:

```text
backend\db.sqlite3
```

## If PowerShell blocks activation

Run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Then:

```powershell
.\.venv\Scripts\Activate.ps1
```

If `npm` is blocked by PowerShell, use `npm.cmd` instead:

```powershell
npm.cmd install
npm.cmd run dev
```

## If demo login does not work

Open a third terminal and run:

```powershell
cd "D:\my nb project\support-ticket-management-system-main\support-ticket-management-system-main\backend"
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
python manage.py seed_data
```

Then try logging in again with the demo credentials.

## If the frontend cannot connect to the backend

Check that:

1. The Django terminal is still running.
2. Django is running on port `8000`.
3. The React frontend is running on port `3000`.
4. The browser is open at `http://localhost:3000/`.

## Stopping the project

In each running terminal, press:

```text
CTRL + C
```

This stops the development server. It does not delete the database or project files.
