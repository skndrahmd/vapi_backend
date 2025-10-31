# Vapi Backend API

Backend server for handling Vapi outbound phone calls.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory with the following variables:
```
VAPI_API_KEY=your_vapi_api_key_here
ASSISTANT_ID=your_assistant_id_here
PHONE_NUMBER_ID=your_phone_number_id_here
PORT=3000
```

3. Start the server:
```bash
npm start
```

## Environment Variables

- `VAPI_API_KEY` - Your Vapi API key
- `ASSISTANT_ID` - Your Vapi assistant ID
- `PHONE_NUMBER_ID` - Your Vapi phone number ID
- `PORT` - Server port (default: 3000)

## API Endpoints

### GET /
Health check endpoint

### POST /call
Initiates an outbound call

**Request Body:**
```json
{
  "phoneNumber": "+1234567890"
}
```

**Response:**
```json
{
  "success": true,
  "callId": "call_id_here",
  "message": "Outbound call initiated successfully"
}
```

## Deployment

For deployment platforms like Render, Railway, or Heroku:

1. Set environment variables in your platform's dashboard
2. The server will automatically use the PORT environment variable
3. Deploy using `npm start` command
