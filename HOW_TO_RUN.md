# College Crush - Setup & Run Guide

## Prerequisites
- **Node.js** installed
- **MongoDB** installed and running as a service

---

## Step 1: Start MongoDB

Make sure MongoDB is running. Check with:
```powershell
Get-Service -Name "MongoDB"
```
If it's not running:
```powershell
Start-Service -Name "MongoDB"
```

---

## Step 2: Start the Backend Server

```powershell
cd "c:\Users\amang\Downloads\NEW APP\NEW APP\server"
node index.js
```

You should see:
```
Server running on port 3101
MongoDB connected
```

Backend runs at: **http://localhost:3101**

---

## Step 3: Start the Frontend

Open a **new terminal** and run:
```powershell
cd "c:\Users\amang\Downloads\NEW APP\NEW APP\client"
npx expo start --web
```

Frontend runs at: **http://localhost:19006**

---

## Login Credentials

| Field    | Value                  |
|----------|------------------------|
| Email    | 24BDA70122@cuchd.in    |
| Password | 123456789              |
| OTP      | 2000 (if registering)  |

---

## Quick Reference

| Service  | URL                        |
|----------|----------------------------|
| Backend  | http://localhost:3101       |
| Frontend | http://localhost:19006      |
| Photos   | http://localhost:3101/photos/1.jpg |

---

## Troubleshooting

### Port already in use
```powershell
Get-Process -Name node | Stop-Process -Force
```
Then restart the backend and frontend.

### MongoDB not connected
Make sure MongoDB service is running:
```powershell
Start-Service -Name "MongoDB"
```

### Login not working
- Make sure backend is running first (port 3101)
- API points to `http://localhost:3101/api` (configured in `client/api.js`)
