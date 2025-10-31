
import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();

// Vapi API Configuration from environment variables
const VAPI_API_KEY = process.env.VAPI_API_KEY;
const ASSISTANT_ID = process.env.ASSISTANT_ID;
const PHONE_NUMBER_ID = process.env.PHONE_NUMBER_ID;
const PORT = process.env.PORT || 3000; 

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(bodyParser.json()); // Parse JSON request bodies


app.get("/", (req, res, next) => {
    res.send("Server is running!")
})

// POST endpoint to create an outbound call
app.post("/call", async (req, res) => {
    try {
        const { phoneNumber } = req.body;
        
        // Validate phone number
        if (!phoneNumber) {
            return res.status(400).json({ error: 'Phone number is required' });
        }
        
        // Create outbound call using Vapi API
        const response = await fetch('https://api.vapi.ai/call', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${VAPI_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                assistantId: ASSISTANT_ID,
                phoneNumberId: PHONE_NUMBER_ID,
                customer: {
                    number: phoneNumber
                }
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            console.log('Call created:', data.id);
            
            // Return success response
            res.status(200).json({
                success: true,
                callId: data.id,
                message: 'Outbound call initiated successfully',
                data: data
            });
        } else {
            console.error('Vapi API error:', data);
            res.status(response.status).json({
                success: false,
                error: data.message || 'Failed to create outbound call'
            });
        }
        
    } catch (error) {
        console.error('Error creating call:', error);
        res.status(500).json({
            success: false,
            error: error.message || 'Failed to create outbound call'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
