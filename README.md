# AI Chatbot Backend

This project is a backend for an AI chatbot that utilizes the OpenAI and Gemini APIs to process user messages and generate responses.

## Project Structure

```
ai-chatbot-backend
├── src
│   ├── app.js               # Entry point of the application
│   ├── routes
│   │   └── chatbot.js       # Routes for chatbot interactions
│   ├── controllers
│   │   └── chatbotController.js # Controller for handling chatbot logic
│   ├── services
│   │   ├── openaiService.js  # Service for OpenAI API interactions
│   │   └── geminiService.js  # Service for Gemini API interactions
│   └── utils
│       └── index.js         # Utility functions
├── package.json              # NPM configuration file
└── README.md                 # Project documentation
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   cd ai-chatbot-backend
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory and add your API keys for OpenAI and Gemini:
   ```
   OPENAI_API_KEY=your_openai_api_key
   GEMINI_API_KEY=your_gemini_api_key
   ```

4. Start the application:
   ```
   npm start
   ```

## Usage

Send a POST request to `/api/chatbot` with a JSON body containing the user's message:
```json
{
  "message": "Hello, how can I help you?"
}
```

The server will respond with a generated message from the AI chatbot.

## Contributing

Feel free to submit issues or pull requests to improve the project!