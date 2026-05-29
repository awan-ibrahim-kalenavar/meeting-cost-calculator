# Meeting Cost Calculator

A full-stack application that helps team leads understand the true cost of meetings before scheduling them. Built with React, Node.js, Express, and MongoDB.

## Features

### Core Features
- **Add Participants**: Add team members with their hourly rates
- **Meeting Duration**: Set meeting duration in minutes
- **Automatic Cost Calculation**: Real-time cost updates as you add participants
- **Dynamic Updates**: Add/remove participants dynamically
- **Form Validation**: Comprehensive validation for all inputs

### Smart Recommendations
- **Agenda Analysis**: AI-powered analysis of meeting agenda
- **Cost Scoring**: 1-10 score system based on multiple factors
- **Warnings & Suggestions**: Contextual recommendations to optimize meetings
- **Priority Detection**: Identifies urgent/critical meetings

### Meeting Management
- **Save Meetings**: Persist meetings to MongoDB database
- **Meeting History**: View all saved meetings with details
- **Cost Breakdown**: See cost per participant
- **Yearly Cost Estimate**: Calculate recurring meeting costs
- **API Integration**: RESTful API for CRUD operations

### UI/UX Features
- **Modern Professional Design**: Clean, professional UI with solid colors
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Fully responsive for mobile, tablet, and desktop
- **Smooth Animations**: Transitions and loading states
- **Currency Support**: Customizable currency symbol

## Tech Stack

### Frontend
- **React 18**: Modern React with hooks and functional components
- **CSS**: Scoped CSS for maintainability
- **Axios/Fetch**: API communication

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (installed locally or MongoDB Atlas connection string)

### Setup Instructions

1. Clone the repository
```bash
git clone <repository-url>
cd innomic assignment
```

2. Install all dependencies (frontend + backend):
```bash
npm run install:all
```

3. Configure environment variables:
- Copy `server/.env.example` to `server/.env`
- Update MongoDB connection string if needed

4. Start MongoDB:
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (update .env with connection string)
```

5. Run the application:

**Option 1: Run both frontend and backend together**
```bash
npm run dev
```

**Option 2: Run separately**
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
npm start
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
meeting-cost-calculator/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── ParticipantForm.js
│   │   ├── ParticipantList.js
│   │   ├── MeetingSummary.js
│   │   ├── RecommendationCard.js
│   │   ├── SavedMeetings.js
│   │   └── ThemeToggle.js
│   ├── styles/
│   │   ├── App.css
│   │   ├── Header.css
│   │   ├── ParticipantForm.css
│   │   ├── ParticipantList.css
│   │   ├── MeetingSummary.css
│   │   ├── RecommendationCard.css
│   │   ├── SavedMeetings.css
│   │   └── ThemeToggle.css
│   ├── utils/
│   │   ├── storage.js (localStorage fallback)
│   │   ├── api.js (API integration)
│   │   ├── calculations.js
│   │   ├── validation.js
│   │   └── recommendation.js
│   ├── App.js
│   └── index.js
├── server/
│   ├── config/
│   │   └── database.js (MongoDB connection)
│   ├── models/
│   │   └── Meeting.js (Mongoose schema)
│   ├── routes/
│   │   └── meetings.js (API endpoints)
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── validateMeeting.js
│   ├── server.js (Express server)
│   ├── .env
│   ├── .env.example
│   └── package.json
├── package.json
└── README.md
```

## API Endpoints

### Meetings API

- **GET /api/meetings** - Get all meetings
- **GET /api/meetings/:id** - Get single meeting by ID
- **POST /api/meetings** - Create new meeting
- **PUT /api/meetings/:id** - Update meeting
- **DELETE /api/meetings/:id** - Delete meeting
- **DELETE /api/meetings** - Delete all meetings
- **GET /api/health** - Health check endpoint

### Example API Request

```javascript
// Create a new meeting
POST /api/meetings
Content-Type: application/json

{
  "participants": [
    {
      "name": "John Doe",
      "hourlyCost": 50,
      "id": 1234567890
    }
  ],
  "duration": 60,
  "totalCost": 50,
  "yearlyCost": 2600,
  "agenda": "Weekly team sync",
  "currency": "$",
  "recommendation": {
    "score": 7,
    "message": "Good for quick alignment",
    "type": "info",
    "warnings": [],
    "suggestions": []
  }
}
```

## Component Overview

### Frontend Components
- **Header**: App title and theme toggle
- **ParticipantForm**: Form to add participants and set meeting details
- **ParticipantList**: Display added participants with cost breakdown
- **MeetingSummary**: Total cost, duration, and cost breakdown
- **RecommendationCard**: Smart recommendations based on analysis
- **SavedMeetings**: History of saved meetings (fetches from API)
- **ThemeToggle**: Dark/light mode toggle

### Backend Components
- **server.js**: Express server setup
- **database.js**: MongoDB connection configuration
- **Meeting.js**: Mongoose model/schema
- **meetings.js**: API route handlers
- **errorHandler.js**: Global error handling middleware
- **validateMeeting.js**: Request validation middleware

### Utilities
- **api.js**: API communication functions with localStorage fallback
- **storage.js**: LocalStorage operations (fallback)
- **calculations.js**: Cost calculations and formatting
- **validation.js**: Form validation functions
- **recommendation.js**: Meeting analysis and recommendation engine

## Recommendation Logic

The recommendation engine analyzes meetings based on:

1. **Agenda Quality**: Short agendas with high costs trigger warnings
2. **Priority Keywords**: "urgent", "production", "client", "incident" increase priority
3. **Duration**: Meetings over 90 minutes suggest shorter sessions
4. **Cost Thresholds**: High-cost meetings trigger warnings
5. **Participant Count**: Large groups suggest reviewing necessity
6. **Async Detection**: Update/status meetings suggest async communication

## Environment Variables

### Server (.env)
```
MONGODB_URI=mongodb://localhost:27017/meeting-calculator
PORT=5000
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Build for Production

### Frontend
```bash
npm run build
```

### Backend
```bash
cd server
npm start
```

## Features Highlights

- ✅ Real-time cost calculation
- ✅ Smart agenda analysis
- ✅ MongoDB database persistence
- ✅ RESTful API with CRUD operations
- ✅ LocalStorage fallback for offline support
- ✅ Dark mode support
- ✅ Responsive design
- ✅ Form validation
- ✅ Cost breakdown per participant
- ✅ Yearly cost estimation
- ✅ Meeting history
- ✅ Modern professional UI
- ✅ Smooth animations
- ✅ Production-ready code

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally
- Check connection string in `.env` file
- For MongoDB Atlas, ensure IP whitelist includes your IP

### API Connection Issues
- Verify backend server is running on port 5000
- Check CORS configuration in server.js
- Ensure REACT_APP_API_URL is set correctly

### Port Conflicts
- Change PORT in server/.env if 5000 is in use
- Change React port if 3000 is in use

## License

MIT License - feel free to use this project for learning or production.
