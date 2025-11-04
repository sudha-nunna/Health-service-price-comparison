# Troubleshooting Guide - Data Not Showing in Frontend

## Quick Checks

### 1. Backend Server Running?
```bash
cd backend
npm run dev
```
Should see: `Server running on port 4000`

### 2. Frontend Server Running?
```bash
cd frontend/care-compare-pro-main
npm run dev
```

### 3. MongoDB Connection?
Check your `.env` file in `backend`:
```
MONGO_URI=mongodb://localhost:27017/carecompare
```
Or whatever your MongoDB connection string is.

### 4. Test Backend API Directly
Open browser and go to:
```
http://localhost:4000/api/specialists
```
Should return JSON with specialists array.

### 5. Check Browser Console
Open browser DevTools (F12) → Console tab
Look for:
- API response logs
- Error messages
- Network errors

### 6. Check Network Tab
DevTools → Network tab → Filter by "specialists"
- Status should be 200
- Response should have `{ success: true, specialists: [...] }`

## Common Issues

### Issue: "Cannot connect to backend server"
**Solution**: 
- Check if backend is running on port 4000
- Check `VITE_API_BASE_URL` in frontend `.env` file (if exists)
- Default is `http://localhost:4000`

### Issue: "No doctors found"
**Solution**:
- Run seed script: `cd backend && node src/seed.js`
- Check MongoDB: Data should be in `specialists` collection
- Backend logs should show: `Found X specialists`

### Issue: Specialty mismatch
**Solution**: 
- Backend now uses case-insensitive search
- "Cardiologist" will match "Cardiology", "cardiology", etc.
- If still not working, try querying without specialty filter

### Issue: CORS errors
**Solution**: Backend already has CORS enabled. If issues persist:
- Check `backend/src/server.js` has `app.use(cors())`
- Ensure backend is running before frontend

## Debug Steps

1. **Check Backend Logs**: Should see `Found X specialists` when API is called
2. **Check Frontend Console**: Should see API response logged
3. **Test API Manually**: Use Postman or curl:
   ```bash
   curl http://localhost:4000/api/specialists
   ```
4. **Verify Data Structure**: MongoDB documents should have:
   - `name`, `specialty`, `rating`, `reviews`, `consultationFee`, `location`, `experienceYears`, `services`, `isRecommended`

## Still Not Working?

1. Check MongoDB connection string
2. Verify data exists: `db.specialists.find().pretty()` in MongoDB shell
3. Check browser console for specific error messages
4. Ensure both servers are running simultaneously

