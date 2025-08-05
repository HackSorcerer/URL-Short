# URL Shortener - Full Stack Application

A complete URL shortening service with a modern React frontend and Node.js/Express backend.

## 🚀 Features

### Backend (Node.js/Express)
- **URL Shortening**: Generate short, unique URLs from long URLs
- **Analytics Tracking**: Track click statistics and visit history
- **MongoDB Integration**: Persistent storage with Mongoose ODM
- **CORS Support**: Cross-origin resource sharing enabled
- **Error Handling**: Comprehensive error handling and validation
- **Health Check**: API health monitoring endpoint

### Frontend (React)
- **Modern UI**: Beautiful Material-UI design with gradient backgrounds
- **URL Shortening**: Easy-to-use form for creating short URLs
- **Analytics Dashboard**: View click statistics and visit history
- **Copy to Clipboard**: One-click copying of shortened URLs
- **Responsive Design**: Works on desktop and mobile devices
- **Error Handling**: User-friendly error messages and validation
- **Loading States**: Visual feedback during API calls

## 🛠️ Technology Stack

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB ODM
- **CORS**: Cross-origin resource sharing
- **ShortID**: URL shortening library

### Frontend
- **React 18**: Modern React with hooks
- **Material-UI**: Beautiful UI components
- **Axios**: HTTP client for API calls
- **React Router**: Client-side routing
- **CSS-in-JS**: Styled components

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or cloud instance)
- npm or yarn package manager

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Short_URL
```

### 2. Backend Setup
```bash
# Install dependencies
npm install

# Start MongoDB (if running locally)
# Make sure MongoDB is running on mongodb://localhost:27017

# Start the backend server
npm start
```

The backend will start on `http://localhost:8001`

### 3. Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The frontend will start on `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
http://localhost:8001
```

### Endpoints

#### 1. Health Check
```
GET /health
```
**Response:**
```json
{
  "status": "OK",
  "message": "URL Shortener API is running"
}
```

#### 2. Generate Short URL
```
POST /url
```
**Request Body:**
```json
{
  "url": "https://example.com/very-long-url"
}
```
**Response:**
```json
{
  "id": "abc123"
}
```

#### 3. Get Analytics
```
GET /url/analytics/:shortId
```
**Response:**
```json
{
  "totalClicks": 5,
  "analytics": [
    {
      "timeStamp": 1640995200000
    }
  ]
}
```

#### 4. Redirect to Original URL
```
GET /:shortId
```
Redirects to the original URL and tracks the visit.

## 🎯 Usage

### URL Shortening
1. Open the application in your browser
2. Enter a long URL in the input field
3. Click "Shorten URL"
4. Copy the generated short URL

### Analytics
1. Navigate to the Analytics tab
2. Enter the short URL ID
3. View click statistics and visit history

## 🏗️ Project Structure

```
Short_URL/
├── backend/
│   ├── controller/
│   │   └── url.js          # API controllers
│   ├── models/
│   │   └── url.js          # MongoDB schema
│   ├── routes/
│   │   └── url.js          # API routes
│   ├── connect.js          # MongoDB connection
│   ├── index.js            # Main server file
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── UrlShortener.js
│   │   │   ├── Analytics.js
│   │   │   └── Navigation.js
│   │   ├── services/
│   │   │   └── api.js      # API service layer
│   │   ├── App.js          # Main app component
│   │   ├── index.js        # App entry point
│   │   └── index.css       # Global styles
│   └── package.json
└── README.md
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
MONGODB_URI=mongodb://localhost:27017/short-url
PORT=8001
```

### Frontend Configuration
Create a `.env` file in the frontend directory:
```env
REACT_APP_API_URL=http://localhost:8001
```

## 🧪 Testing

### API Testing
The backend includes comprehensive error handling and validation:
- URL format validation
- Required field validation
- Database error handling
- Network error handling

### Frontend Testing
The frontend includes:
- Form validation
- API error handling
- Loading states
- User feedback

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB (local or cloud)
2. Configure environment variables
3. Deploy to your preferred platform (Heroku, Vercel, etc.)

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy the `build` folder to your preferred platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:
1. Check the console for error messages
2. Verify MongoDB is running
3. Ensure all dependencies are installed
4. Check network connectivity

## 🎉 Success!

Your URL shortener is now fully functional with:
- ✅ Backend API with CORS support
- ✅ Frontend React application
- ✅ MongoDB database integration
- ✅ Analytics tracking
- ✅ Error handling
- ✅ Modern UI/UX
- ✅ Responsive design

Happy URL shortening! 🚀 