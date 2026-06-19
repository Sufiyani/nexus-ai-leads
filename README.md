# NexusAI Leads 🤖📊

NexusAI Leads is an intelligent lead management system built on the MERN stack (MongoDB, Express, React, Node.js). It seamlessly collects project inquiries, classifies them using Google Gemini AI (HOT, WARM, COLD), stores them in a database, triggers an email notification, and updates a Google Sheet pipeline—all in real-time.

## Features

- **Lead Intake Form**: A beautiful, responsive frontend to collect client inquiries (Name, Email, Budget, Timeline, Project Details).
- **AI Classification**: Integrates with Google Gemini AI to analyze the lead's intent, budget, and timeline, and automatically assign an AI Score and reasoning.
- **Google Sheets Sync**: Appends every new classified lead to a centralized Google Sheet pipeline for team visibility.
- **Email Notifications**: Instantly sends an alert email via Nodemailer for newly captured leads.
- **Admin Dashboard**: Secure, JWT-authenticated dashboard to search, view, and manage captured leads.

## Tech Stack

- **Frontend**: React (Vite), React Router, Axios, Vanilla CSS
- **Backend**: Node.js, Express, Mongoose
- **Database**: MongoDB
- **AI Engine**: Google Gemini API (`@google/genai`)
- **Integrations**: Google Sheets API (`googleapis`), Nodemailer

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (Local or Atlas)
- Google Cloud Service Account (for Sheets API)
- Google Gemini API Key
- Gmail App Password (for Nodemailer)

### Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd "AI Lead Agent"
   ```

2. **Install Backend Dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies:**
   ```bash
   cd frontend
   npm install
   ```

### Environment Variables

Create a `.env` file in the `backend/` directory and configure the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

# Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key

# Nodemailer (Gmail)
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
COMPANY_EMAIL=email_address_to_receive_alerts

# Google Sheets API
GOOGLE_SHEET_ID=your_spreadsheet_id
GOOGLE_CLIENT_EMAIL=your_service_account_email
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

### Running the Application

1. **Start the Backend:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Start the Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Access the App:**
   - Frontend is available at: `http://localhost:5173`
   - Create an admin account by navigating to `http://localhost:5173/signup`

## Project Structure

```text
├── backend/
│   ├── controllers/      # Route handlers
│   ├── middleware/       # JWT auth logic
│   ├── models/           # Mongoose schemas (Lead, Admin)
│   ├── routes/           # Express routes
│   ├── services/         # Integrations (aiService, emailService, sheetService)
│   └── server.js         # Entry point
└── frontend/
    └── src/
        ├── components/   # Navbar, etc.
        ├── pages/        # InquiryForm, Login, Signup, Dashboard
        ├── App.jsx       # Main App component
        └── index.css     # Global styles
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
