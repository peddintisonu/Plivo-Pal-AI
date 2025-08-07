# Plivo Pal - AI Chatbot Assignment

Plivo Pal is a full-stack, production-ready AI chatbot built for the Plivo Internship Assignment. It features a responsive and polished user interface, a robust Python backend, and a seamless connection to Google's Gemini API.

**Live Demo:** [**Link to your deployed Vercel app will go here**]

![Plivo Pal Screenshot](./demo.png)

---

## Features

-   **Real-time AI Chat:** Get instant, helpful responses from the Google Gemini model.
-   **Dual Theming:** Automatically detects the user's system preference (Light/Dark) on first visit and saves their choice for future sessions.
-   **Persistent History:** The last 3 successful question-and-answer pairs are saved and loaded when starting a new session.
-   **Full Session View:** The entire conversation is kept in view during an active session, providing full context.
-   **Mobile Responsive:** A fluid design that provides an excellent user experience on both desktop and mobile devices.
-   **Smart Rate Limiting:** A session-based limit of 5 queries to prevent abuse, with a clean UI indicator and disabled input upon reaching the limit.
-   **Polished UI:** Features a custom, theme-aware scrollbar and modern iconography for a professional feel.

---

## Tech Stack

-   **Frontend:** React (with Vite), CSS3
-   **Backend:** Python, FastAPI
-   **AI:** Google Gemini Pro API
-   **Deployment:** Vercel (Frontend), Render (Backend)

---

## Local Setup & Installation

To run this project on your local machine, please follow these steps.

### Prerequisites

-   Python 3.8+
-   Node.js v18+ & npm
-   A Google Gemini API Key

### 1. Backend Setup

First, set up and run the Python backend server.

```bash
# 1. Navigate to the backend directory
cd backend

# 2. Create and activate a virtual environment
# On Windows:
python -m venv venv
.\venv\Scripts\activate

# On macOS/Linux:
python3 -m venv venv
source venv/bin/activate

# 3. Install the required Python packages
pip install -r requirements.txt

# 4. Create a .env file in the 'backend' directory.
#    Copy the contents of .env.example and add your API key.
#    It should contain: GOOGLE_API_KEY="your_actual_gemini_key"

# 5. Run the backend server
uvicorn app.main:app --reload
```
The backend API will now be running at `http://127.0.0.1:8000`.

### 2. Frontend Setup

In a **new terminal window**, set up and run the React frontend.

```bash
# 1. Navigate to the frontend directory from the root
cd frontend

# 2. Install the required Node.js packages
npm install

# 3. Create a .env file in the 'frontend' directory.
#    This is only needed for local development.
#    It should contain: VITE_API_URL="http://127.0.0.1:8000/api/ask"

# 4. Run the frontend development server
npm run dev
```
The application will now be running at `http://localhost:5173`.

---

## Build Commands for Production

If you need to build the project for a custom production environment:

-   **Frontend:** From the `/frontend` directory, run `npm run build`. The optimized, static assets will be generated in the `/frontend/dist` folder.
-   **Backend:** The backend does not have a traditional "build" step. It is run directly by a production-grade server like Gunicorn or Uvicorn, as shown in the deployment start command.

---

## Pushing to GitHub

This repository is structured as a monorepo and is ready to be pushed.

```bash
# 1. Initialize a Git repository in the root directory
git init

# 2. Add all files to staging (the root .gitignore will handle exclusions)
git add .

# 3. Make your first commit
git commit -m "feat: Initial commit of Plivo Pal AI chatbot"

# 4. Link to your remote GitHub repository and push
git remote add origin https://github.com/your-username/your-repo-name.git
git branch -M main
git push -u origin main
```
This project is production-ready and can be deployed directly from the GitHub repository to services like Vercel and Render.