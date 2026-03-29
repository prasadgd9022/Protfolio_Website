# Portfolio Backend Server

Node.js server with Express and MongoDB for the portfolio contact form.

## Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Create `.env` file:**
Copy `.env.example` to `.env` and fill in your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
```

3. **Start MongoDB:**
```bash
# If using local MongoDB
mongod
```

4. **Run the server:**
```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### POST `/api/contacts`
Submit a contact form message
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, interested in your services"
}
```

### GET `/api/contacts`
Get all contact submissions (returns JSON array)

### DELETE `/api/contacts/:id`
Delete a specific contact

### GET `/api/health`
Health check endpoint

## Environment Variables

- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `EMAIL_USER` - Gmail account for notifications
- `EMAIL_PASSWORD` - Gmail app password (not regular password)
- `FRONTEND_URL` - Frontend application URL for CORS

## MongoDB Setup

### Local Setup
1. Download MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Install and run MongoDB
3. Use connection string: `mongodb://localhost:27017/portfolio`

### Cloud Setup (MongoDB Atlas)
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Get connection string and update `.env`

## Email Setup (Gmail)

1. Enable 2-Step Verification on your Gmail account
2. Generate App Password: [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
3. Use the app password in `.env`

## Testing

Use Postman or cURL to test:

```bash
# Test health
curl http://localhost:5000/api/health

# Submit contact
curl -X POST http://localhost:5000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Hello"}'
```

## Files Structure

```
server/
├── server.js          # Main server file
├── package.json       # Dependencies
├── .env.example       # Environment template
└── README.md          # This file
```
