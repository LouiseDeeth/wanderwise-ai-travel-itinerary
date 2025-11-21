[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-2972f46106e565e64193e422d61a12cf1da4916b45550586e14ef0a7c637dd04.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=21774290)
# AIAP Final Project

**Title:** Travel Itinerary Builder 
**Name:** Louise Deeth 
**Student ID:** G00424657  
**Link to Screencast:** (Insert link)

## 📚 Documentation

- **[AI-USAGE.md](./AI-USAGE.md)** - Detailed documentation of AI-assisted programming techniques used in this project

## Application Function

**Travel Itinerary Builder**

This application generates personalized travel plans using AI. Key features include:
- **AI-generated personalised travel plans**: Custom itineraries based on your interests.
- **Budget-friendly recommendations**: Suggestions that fit your budget.
- **RAG (Retrieval-Augmented Generation)**: Suggestions based on travel preferences and local data.
- **MCP (Model Context Protocol)**: Connects to travel, weather, and booking APIs for real-time information.

## Running the Application

Follow these steps to run the application locally.

### Prerequisites
- Python 3.8+
- Node.js and npm

### Backend Setup (Python)
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the backend server:
   ```bash
   uvicorn main:app --reload
   ```
   The backend will be available at `http://localhost:8000`.

### Frontend Setup (React)
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`.

## Minimum Project Requirements

Confirm and demonstrate how you have met all minimum project requirements:

* The project, including code and documentation, will be fully contained in the provided Git repo.
* The project **MUST** contain a working app which matches the app you chose.
* **Python backend is REQUIRED** for all AI/RAG/database logic.
* The app must include Backend as a Service (BaaS) integration such as Firebase or Supabase.
* **Implement at least ONE advanced AI technique** (MCP or RAG) either for development or in your app.
* The app must not resemble in any way an app you have previously developed for another module or are currently developing for any project.
* The application must run. 30% grade reduction if code does not compile.
* You MUST have a Screencast explaining your code. 50% reduction in grade if no screencast is provided or is inaccessible.
* You MUST have a completed **AI-USAGE.md** file documenting your AI-assisted programming techniques.
* The application code must be formatted in a consistent and standard way.
* The code must contain comments. One comment per class, method and variable at minimum.
* There must be two commits per week minimum (Note: Should be many commits per day coding).
* The documentation and commentary must be free of grammar and spelling mistakes.## Project Requirements above and beyond

Discuss any application features or design elements that show you went above and beyond basic requirements.

## Application Architecture

Discuss in detail how the application is structured. List all pages and their purpose. List their methods and what they do. Discuss what structures are used to store data object.

Add a screenshot of the application architecture.

## Roadblocks and Unfinished Functionality

Discuss the issues you faced with creating your application. Provide possible solutions to these issues. What would you have done differently if you had to do this again? What did you not get finished?

## Resources

Provide links to resources used:

* [YouTube](https://www.youtube.com/watch?v=Y0vH5Cm3HAk) - YouTube Tutorial I found helpful
