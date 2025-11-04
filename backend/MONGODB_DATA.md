# MongoDB Dummy Data Instructions

## Database and Collection

- **Database Name**: Your database name (check your `.env` file `MONGO_URI` connection string)
- **Collection Name**: `specialists` (Mongoose model name: `Specialist`)

## How to Insert Data

### Option 1: Using the Seed Script (Recommended)

1. Make sure your `.env` file has the correct `MONGO_URI` pointing to your MongoDB database
2. Navigate to the backend directory:
   ```bash
   cd backend
   ```
3. Run the seed script:
   ```bash
   node src/seed.js
   ```

This will:
- Delete all existing specialists
- Insert 6 dummy doctors with complete data matching the UI requirements

### Option 2: Using MongoDB Compass or MongoDB Shell

If you prefer to insert data manually, use the following JSON data:

```json
[
  {
    "name": "Dr. Sarah Johnson",
    "specialty": "Cardiologist",
    "qualifications": "MD, FACC",
    "hospital": "New York Medical Center",
    "rating": 4.9,
    "reviews": 234,
    "consultationFee": 150,
    "location": "New York, NY",
    "experienceYears": 15,
    "services": {
      "videoConsultation": true,
      "homeVisit": false,
      "insuranceAccepted": true,
      "weekendAvailability": true,
      "sameDayAppointment": true
    },
    "isRecommended": true,
    "profileImage": ""
  },
  {
    "name": "Dr. Michael Chen",
    "specialty": "Cardiologist",
    "qualifications": "MD, PhD",
    "hospital": "Central Heart Clinic",
    "rating": 4.7,
    "reviews": 189,
    "consultationFee": 180,
    "location": "New York, NY",
    "experienceYears": 12,
    "services": {
      "videoConsultation": true,
      "homeVisit": true,
      "insuranceAccepted": true,
      "weekendAvailability": false,
      "sameDayAppointment": true
    },
    "isRecommended": false,
    "profileImage": ""
  },
  {
    "name": "Dr. Emily Rodriguez",
    "specialty": "Cardiologist",
    "qualifications": "MD",
    "hospital": "City General Hospital",
    "rating": 4.8,
    "reviews": 156,
    "consultationFee": 130,
    "location": "New York, NY",
    "experienceYears": 10,
    "services": {
      "videoConsultation": false,
      "homeVisit": false,
      "insuranceAccepted": true,
      "weekendAvailability": true,
      "sameDayAppointment": false
    },
    "isRecommended": false,
    "profileImage": ""
  },
  {
    "name": "Dr. A. Smith",
    "specialty": "Cardiologist",
    "qualifications": "MD, FACC",
    "hospital": "City Hospital",
    "rating": 4.6,
    "reviews": 120,
    "consultationFee": 140,
    "location": "New York, NY",
    "experienceYears": 8,
    "services": {
      "videoConsultation": true,
      "homeVisit": true,
      "insuranceAccepted": true,
      "weekendAvailability": true,
      "sameDayAppointment": true
    },
    "isRecommended": false,
    "profileImage": ""
  },
  {
    "name": "Dr. B. Jones",
    "specialty": "Neurologist",
    "qualifications": "MD, PhD",
    "hospital": "Central Clinic",
    "rating": 4.5,
    "reviews": 98,
    "consultationFee": 160,
    "location": "New York, NY",
    "experienceYears": 11,
    "services": {
      "videoConsultation": true,
      "homeVisit": false,
      "insuranceAccepted": true,
      "weekendAvailability": false,
      "sameDayAppointment": false
    },
    "isRecommended": false,
    "profileImage": ""
  },
  {
    "name": "Dr. C. Patel",
    "specialty": "Dentist",
    "qualifications": "DDS",
    "hospital": "Dental Care Center",
    "rating": 4.8,
    "reviews": 200,
    "consultationFee": 100,
    "location": "New York, NY",
    "experienceYears": 14,
    "services": {
      "videoConsultation": false,
      "homeVisit": false,
      "insuranceAccepted": true,
      "weekendAvailability": true,
      "sameDayAppointment": true
    },
    "isRecommended": false,
    "profileImage": ""
  }
]
```

### Using MongoDB Shell (mongosh)

```javascript
use your_database_name

db.specialists.insertMany([
  {
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    qualifications: "MD, FACC",
    hospital: "New York Medical Center",
    rating: 4.9,
    reviews: 234,
    consultationFee: 150,
    location: "New York, NY",
    experienceYears: 15,
    services: {
      videoConsultation: true,
      homeVisit: false,
      insuranceAccepted: true,
      weekendAvailability: true,
      sameDayAppointment: true
    },
    isRecommended: true,
    profileImage: ""
  },
  // ... add other doctors similarly
])
```

## Verify Data Insertion

After inserting, verify the data:

```javascript
db.specialists.find().pretty()
```

You should see all 6 doctors with complete information including ratings, reviews, fees, locations, experience, and services.

## Notes

- The `isRecommended: true` flag will display a "Recommended" badge on Dr. Sarah Johnson's card
- All doctors include complete service information (video consultation, home visit, insurance, weekend availability, same-day appointments)
- The data matches the structure shown in the comparison cards UI

