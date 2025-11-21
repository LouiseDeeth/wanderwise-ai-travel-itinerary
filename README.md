[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-2972f46106e565e64193e422d61a12cf1da4916b45550586e14ef0a7c637dd04.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=21774290)
# AIAP Final Project

**Title:** Items Application Manager  
**Name:** Patrick Murphy  
**Student ID:** G00123456  
**Link to Screencast:** [http://www.youtube.com/watch?v=mSX3OyW9Rao](https://www.youtube.com/watch?v=mSX3OyW9Rao)

## 📚 Documentation

- **[AI-USAGE.md](./AI-USAGE.md)** - Detailed documentation of AI-assisted programming techniques used in this project

## Application Function

Discuss what the application does. Add a screenshot image of the application in use. 

## Running the Application

Provide step by step instructions on how to run your application. Are there any prerequisite software required?

### Backend Setup (Python - REQUIRED)
```bash
# Example Python backend setup
1. Create and activate virtual environment
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate

2. Install Python dependencies
   pip install -r requirements.txt

3. Set up environment variables (create .env file)
   # Add your API keys, database URLs, etc.

4. Run the backend server
   python app.py  # or uvicorn main:app --reload for FastAPI
```

### Frontend Setup (if applicable)
```bash
# Example for React frontend
1. Navigate to frontend directory
   cd frontend

2. Install dependencies
   npm install

3. Run the development server
   npm start
```

### Alternative: All-in-One Python Setup (Streamlit/Gradio/Flask)
```bash
# If using Streamlit or Gradio
1. Create and activate virtual environment
   python -m venv venv
   source venv/bin/activate

2. Install dependencies
   pip install -r requirements.txt

3. Run the application
   streamlit run app.py  # or: gradio app.py
```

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
