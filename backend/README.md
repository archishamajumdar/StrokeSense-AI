# StrokeSense AI Backend

Backend service for StrokeSense AI healthcare tool.

## Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the backend directory and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. Start the server:
   ```
   npm start
   ```

The server will run on port 5000.

## API Endpoints

- POST /create-payment: Simulate payment request
- POST /verify-payment: Mock payment verification
- POST /analyze-symptoms: Analyze symptoms using AI