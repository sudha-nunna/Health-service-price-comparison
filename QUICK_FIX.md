# Quick Fix for Connection Error

## The Problem
Your frontend is trying to connect to `http://localhost:4001` but your backend might be on port `4000`.

## Quick Solution

### Option 1: Make Backend Run on Port 4000 (Recommended)

1. **Check backend port:**
   ```bash
   cd backend
   cat .env  # or check if PORT is set
   ```

2. **If backend/.env doesn't exist or PORT is not set:**
   - Backend will use port 4000 by default (which is correct)

3. **If backend/.env has `PORT=4001`:**
   - Either remove that line OR change it to `PORT=4000`

### Option 2: Make Frontend Use Port 4001

If your backend MUST run on 4001:

1. **Create frontend .env file:**
   ```bash
   cd frontend/care-compare-pro-main
   echo VITE_API_BASE_URL=http://localhost:4001 > .env
   ```

2. **Restart frontend:**
   ```bash
   # Stop frontend (Ctrl+C)
   npm run dev
   ```

## Verification Steps

1. **Start backend:**
   ```bash
   cd backend
   npm run dev
   ```
   Look for: `Server running on port XXXX`

2. **Test backend:**
   Open browser: `http://localhost:XXXX/api/specialists`
   (Replace XXXX with actual port number)

3. **Start frontend:**
   ```bash
   cd frontend/care-compare-pro-main
   npm run dev
   ```

4. **Check browser console:**
   - Open DevTools (F12)
   - Look for: `API Base URL: http://localhost:XXXX`
   - This should match your backend port

## Most Common Fix

**If you're not sure which port to use, use port 4000 (default):**

1. Make sure backend runs on 4000 (default)
2. Create frontend `.env` file:
   ```bash
   cd frontend/care-compare-pro-main
   echo VITE_API_BASE_URL=http://localhost:4000 > .env
   ```
3. Restart frontend

## Still Getting Error?

1. **Verify backend is running:**
   - Check terminal for "Server running on port..."
   - Try accessing `http://localhost:XXXX` in browser

2. **Check MongoDB:**
   - Backend should show "MongoDB connected"
   - If not, check `backend/.env` has correct `MONGO_URI`

3. **Restart both servers:**
   - Stop both (Ctrl+C)
   - Start backend first
   - Then start frontend

