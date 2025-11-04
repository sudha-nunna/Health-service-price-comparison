# Setup Instructions - Fix Connection Error

## Problem
Frontend cannot connect to backend server. Error shows: "Cannot connect to backend server at http://localhost:4001"

## Solution Steps

### Step 1: Check Backend Port
The error shows port **4001**, but default is **4000**. Check which port your backend is actually using:

1. **Check backend `.env` file** (if exists):
   ```bash
   cd backend
   cat .env
   ```
   Look for: `PORT=4001` or `PORT=4000`

2. **Check backend terminal output** when you start it:
   ```bash
   cd backend
   npm run dev
   ```
   Should show: `Server running on port 4000` (or whatever port it's using)

### Step 2: Set Frontend API URL
Create or update `.env` file in `frontend/care-compare-pro-main/`:

**Option A: If backend is on port 4000 (default)**
```bash
cd frontend/care-compare-pro-main
echo "VITE_API_BASE_URL=http://localhost:4000" > .env
```

**Option B: If backend is on port 4001**
```bash
cd frontend/care-compare-pro-main
echo "VITE_API_BASE_URL=http://localhost:4001" > .env
```

### Step 3: Restart Frontend
After creating/updating `.env`, restart the frontend:
```bash
# Stop the frontend (Ctrl+C)
# Then restart:
npm run dev
```

### Step 4: Verify Both Servers Are Running

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Should see:
```
MongoDB connected
Server running on port 4000
API Base URL: http://localhost:4000
```

**Terminal 2 - Frontend:**
```bash
cd frontend/care-compare-pro-main
npm run dev
```

### Step 5: Test Backend Directly
Open browser and go to: `http://localhost:4000/api/specialists`

Should return JSON with doctors data. If this works, the backend is fine.

### Step 6: Check Browser Console
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for: `API Base URL: http://localhost:XXXX`
4. This shows what URL frontend is using

## Common Issues & Fixes

### Issue: Port Mismatch
**Symptom**: Error shows port 4001, but backend runs on 4000
**Fix**: Create `.env` file in frontend with correct port

### Issue: Backend Not Running
**Symptom**: "Cannot connect to backend server"
**Fix**: 
```bash
cd backend
npm run dev
```

### Issue: MongoDB Not Connected
**Symptom**: Backend starts but no data
**Fix**: Check `backend/.env` has correct `MONGO_URI`

### Issue: CORS Error
**Symptom**: Network error in browser console
**Fix**: Backend already has CORS enabled. If issue persists, check `backend/src/server.js` has `app.use(cors())`

## Quick Test

1. **Backend Test:**
   ```bash
   curl http://localhost:4000/api/specialists
   ```
   Should return JSON

2. **Frontend Test:**
   - Open browser console
   - Look for "API Base URL" log
   - Should match your backend port

## Still Not Working?

1. Check firewall settings
2. Verify both servers are on same machine
3. Try accessing backend URL directly in browser
4. Check for any error messages in backend terminal
5. Verify MongoDB is running and connected

