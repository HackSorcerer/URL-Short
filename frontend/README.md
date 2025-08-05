# URL Shortener React Frontend

A modern, beautiful React application for shortening URLs and tracking analytics.

## Features

- **URL Shortening**: Convert long URLs into short, shareable links
- **Analytics Tracking**: View click statistics and visit history
- **Modern UI**: Beautiful Material-UI design with gradient backgrounds
- **Copy to Clipboard**: One-click copying of shortened URLs
- **Responsive Design**: Works on desktop and mobile devices
- **Error Handling**: Comprehensive error handling and user feedback

## API Integration

### Backend API Endpoints

The React app integrates with the following backend endpoints:

1. **POST /url** - Generate short URL
   - Request: `{ "url": "https://example.com/long-url" }`
   - Response: `{ "id": "abc123" }`

2. **GET /url/analytics/:shortId** - Get URL analytics
   - Response: `{ "totalClicks": 5, "analytics": [...] }`

3. **GET /:shortId** - Redirect to original URL
   - Automatically redirects users to the original URL

### API Service Layer

The app uses a centralized API service (`src/services/api.js`) that:

- **Axios Configuration**: Pre-configured axios instance with base URL
- **Error Handling**: Consistent error handling across all API calls
- **Response Processing**: Standardized response processing
- **URL Generation**: Helper function to generate full short URLs

### Step-by-Step API Integration

#### 1. API Service Setup
```javascript
// src/services/api.js
const API_BASE_URL = 'http://localhost:8001';

export const urlService = {
  generateShortUrl: async (longUrl) => {
    const response = await api.post('/url', { url: longUrl });
    return response.data;
  },
  
  getAnalytics: async (shortId) => {
    const response = await api.get(`/url/analytics/${shortId}`);
    return response.data;
  }
};
```

#### 2. Component Integration
```javascript
// In UrlShortener component
const handleSubmit = async (e) => {
  try {
    const result = await urlService.generateShortUrl(longUrl);
    const fullShortUrl = urlService.getFullShortUrl(result.id);
    setShortUrl(fullShortUrl);
  } catch (err) {
    setError(err.message);
  }
};
```

#### 3. State Management
- **Loading States**: Track API call progress
- **Error States**: Handle and display API errors
- **Success States**: Show success messages and results

#### 4. User Experience
- **Form Validation**: Client-side URL validation
- **Loading Indicators**: Show progress during API calls
- **Error Messages**: Clear error communication
- **Success Feedback**: Confirmation of successful operations

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- Backend server running on port 8001
- MongoDB running locally

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Backend Setup
```bash
# In the root directory
npm install
npm start
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── UrlShortener.js    # Main URL shortening component
│   │   ├── Analytics.js       # Analytics tracking component
│   │   └── Navigation.js      # App navigation
│   ├── services/
│   │   └── api.js            # API service layer
│   ├── App.js                # Main app component
│   └── index.js              # App entry point
├── package.json
└── README.md
```

## Technologies Used

- **React 18**: Modern React with hooks
- **Material-UI**: Beautiful UI components
- **Axios**: HTTP client for API calls
- **React Router**: Client-side routing
- **CSS-in-JS**: Styled components with Material-UI

## Development

### Available Scripts
- `npm start`: Start development server
- `npm build`: Build for production
- `npm test`: Run tests
- `npm eject`: Eject from Create React App

### Environment Variables
Create a `.env` file in the frontend directory:
```
REACT_APP_API_URL=http://localhost:8001
```

## API Error Handling

The app handles various API error scenarios:

1. **Network Errors**: Connection issues
2. **Validation Errors**: Invalid URL format
3. **Server Errors**: Backend processing errors
4. **Not Found Errors**: Invalid short URL IDs

## Future Enhancements

- User authentication and personal URL management
- Custom short URL aliases
- QR code generation for shortened URLs
- Advanced analytics with charts and graphs
- Bulk URL shortening
- API rate limiting and usage tracking
