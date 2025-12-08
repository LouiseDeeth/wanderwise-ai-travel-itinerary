# AI-USAGE Documentation

## About This Document

This document provides comprehensive documentation of all AI-assisted programming techniques, tools, and methodologies used throughout the development of this project. It demonstrates proficiency in modern AI-assisted development practices and serves as evidence of thoughtful engagement with AI tools. This documentation is a required component of the AIAP module assessment and should be 2-3 pages in length.

**Complete all relevant sections below to document:**
- AI tools and techniques used during development
- Implementation of MCP or RAG (for development or in your app)
- Effective prompting examples with real code
- Challenges faced and lessons learned
- Reflection on AI's impact on your development process

---

## 1. AI Tools Used

List all AI tools you used during development. For each tool, briefly describe how you used it.

**Your Tools:**
- **GitHub Copilot** - Used as the primary coding assistant for generating boilerplate code (FastAPI/React), debugging errors (CORS, port binding), and refactoring code structure.
- **Google Gemini API** - Integrated into the application as the core intelligence engine to generate personalized travel itineraries based on user prompts.
- **Claude (Anthropic)** - Used for complex problem solving and architectural advice. Specifically used to implement the Model Context Protocol (MCP) server and verify the connection with the Claude Desktop environment.
- **ChatGPT** - Used for initial brainstorming of the project architecture and understanding the requirements for a RAG-based travel planner. Also used to generate the initial seed data for the `knowledge_base.json` file, creating structured travel tips and 'hidden gems' to populate the RAG system.

---

## 2. Prompting Techniques Applied

Document the specific AI prompting techniques you learned and applied during development.

### Techniques Used:

#### Few-Shot Learning
Describe how you provided examples to the AI to get better results.

**Example:**
```
In the `itinerary_service.py`, while I didn't use explicit few-shot examples in the final prompt, 
during testing I provided the AI with examples of the desired JSON output format to ensure 
it strictly adhered to the schema required by the frontend.
```

#### Chain-of-Thought Prompting
Explain how you broke down complex problems into steps.

**Example:**
```
When building the application, I broke the request down into distinct phases:
1. "Initialize the project structure with backend and frontend directories."
2. "Set up Python backend with virtual environment."
3. "Initialize React frontend."
4. "Implement the AI integration."
This allowed Copilot to focus on one context at a time, reducing errors.
```

#### Prompt Refinement Iterations
Describe how you improved your prompts based on initial results.

**Example:**
```
Initial prompt to Gemini: "Create a travel itinerary for Paris."
Refined prompt: "Create a {duration}-day travel itinerary for a trip to {destination}. 
Budget: {budget}. Interests: {interests}. Return the response in strict JSON format 
matching this structure: {...}"
This refinement was crucial for parsing the response in the application.
```

#### Context-Aware Prompting
Explain how you provided relevant context to get better responses.

**Example:**
```
In the RAG implementation, I injected specific local travel tips from `knowledge_base.json` 
directly into the system prompt. This gave the AI "context" about hidden gems that it 
might not have prioritized otherwise, making the itinerary more unique.
```

#### Other Techniques
**Role Prompting**: I implicitly assigned the AI the role of a "Travel Agent" by asking it to consider budget, interests, and travel style, ensuring the tone and content were appropriate.

---

## 3. Advanced Technique Implementation

**I implemented:** ✅ MCP (Model Context Protocol)  ✅ RAG (Retrieval-Augmented Generation)

**I used this technique:** ☐ For Development (to help me code)  ✅ In My App (as a user feature)

---

### Option A: MCP (Model Context Protocol) Implementation

**⚠️ Only complete this section if you implemented MCP**

**1. What MCP Server did you use?**
I built a custom MCP server using the `mcp` Python SDK (FastMCP).

**2. How did you use it?**
I created a server (`backend/mcp_server.py`) that exposes three powerful tools:
1.  `get_travel_tips`: Accesses my application's unique RAG knowledge base.
2.  `get_weather_forecast`: Fetches real-time weather data for any city.
3.  `get_exchange_rate`: Retrieves live currency exchange rates.

**3. Why is this useful?**
This allows any MCP-compliant AI agent (like Claude Desktop or an IDE assistant) to connect to my running application and query its curated travel data directly, as well as get live environmental data to help plan trips (e.g., checking if it's raining in Paris or what the EUR/USD rate is).

**4. Implementation Details:**
- **File:** `backend/mcp_server.py`
- **Tools:** `get_travel_tips`, `get_weather_forecast`, `get_exchange_rate`
- **Function:** Wraps RAG logic and external APIs (wttr.in, open.er-api.com) to serve them over the Model Context Protocol.

---

### Option B: RAG (Retrieval-Augmented Generation) Implementation

**⚠️ Only complete this section if you implemented RAG**

#### RAG Implementation Approach
Describe your technical implementation:
- What vector database or search technology did you use? (e.g., ChromaDB, FAISS, Pinecone)
- How did you chunk and embed your documents?
- What embedding model did you use? (e.g., OpenAI embeddings, sentence-transformers)

**My Implementation:**
```
I implemented a lightweight, JSON-based RAG system suitable for a prototype. 
Instead of a heavy vector database, I used a structured `knowledge_base.json` file 
containing travel tips keyed by destination. The retrieval logic (`rag_service.py`) 
performs keyword matching against the user's destination and interests to fetch 
relevant "chunks" of text (tips) and injects them into the Gemini prompt context.
```

#### How I Used RAG

**Choose one:**

**☑ In My App:**
Explain how RAG provides features to your users:
- What knowledge base do users query?
- How does RAG improve the user experience?
- What kind of questions can users ask?

**Example:**
```
The app uses RAG to enhance standard AI generation with curated "local secrets." 
When a user asks for a trip to "Paris" with an interest in "food," the system 
retrieves specific food-related tips for Paris from our local database (e.g., 
"Visit Le Marais for falafel") and instructs Gemini to incorporate these specific 
suggestions into the generated day-by-day plan. This makes the itinerary feel 
more bespoke and less generic.
```

#### Knowledge Base Details
- **Size:** Small curated dataset (JSON)
- **Content Type:** Travel tips and hidden gems for major cities (Paris, Tokyo, London, Rome)
- **Update Frequency:** Static file, easily extensible

#### Technical Implementation
```python
# backend/rag_service.py

import json
import os

def load_knowledge_base():
    base_path = os.path.dirname(os.path.abspath(__file__))
    file_path = os.path.join(base_path, "data", "knowledge_base.json")
    with open(file_path, "r") as f:
        return json.load(f)

def retrieve_context(destination: str, interests: list[str]) -> str:
    kb = load_knowledge_base()
    context = []
    
    # Simple keyword matching retrieval
    dest_data = kb.get(destination.lower())
    if dest_data:
        # ... logic to filter tips by interest ...
        pass
        
    return "\n".join(context)
```

#### Screenshots/Evidence
*(Please refer to the `backend/rag_service.py` and `backend/data/knowledge_base.json` files in the repository)*

---

## 4. Effective Prompts Examples

Provide 3-5 examples of effective prompts that generated useful code or solutions.

### Example 1: Generating the Itinerary Service

**Original Prompt:**
```
Create a service to handle itinerary generation logic. It should take the user preferences 
and return a structured itinerary. Initially, just mock the data so we can test the frontend.
```

**AI-Generated Response:**
```python
def generate_mock_itinerary(prefs: TravelPreferences) -> Itinerary:
    # ... (Generated a complete mock function with Pydantic models)
    return Itinerary(
        trip_title=f"My {prefs.travel_style} trip to {prefs.destination}",
        days=days,
        total_estimated_cost=prefs.budget
    )
```

**Why It Was Effective:**
The prompt was specific about the input (`user preferences`) and output (`structured itinerary`), and explicitly asked for a "mock" implementation first. This allowed us to build the frontend integration before worrying about the complex AI API integration.

---

### Example 2: Integrating Gemini with RAG

**Original Prompt:**
```
Update the itinerary generation to use Google Gemini. I want to inject the context 
retrieved from the RAG service into the prompt. The prompt should ask Gemini to 
consider this local knowledge.
```

**AI-Generated Response:**
```python
    # Retrieve relevant context using RAG
    rag_context = retrieve_context(prefs.destination, prefs.interests)

    prompt = f"""
    Create a {prefs.duration_days}-day travel itinerary for a trip to {prefs.destination}.
    ...
    {rag_context}
    
    If the local knowledge above is relevant, please incorporate it into the itinerary activities.
    ...
    """
```

**Why It Was Effective:**
This prompt clearly defined the data flow: RAG Service -> Prompt Context -> Gemini. It ensured the AI understood *how* to use the retrieved information (by "injecting" it).

---

### Example 3: Debugging CORS Issues

**Original Prompt:**
```
The frontend is failing to fetch from the backend with a "Failed to fetch" error. 
I am running in Codespaces. How do I fix this?
```

**AI-Generated Response:**
```python
# backend/main.py
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow ALL origins to fix connection issues
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```
*(And instructions to update `vite.config.js` proxy)*

**Why It Was Effective:**
Providing the specific error message ("Failed to fetch") and the environment ("Codespaces") allowed the AI to diagnose the issue correctly as a CORS/Network configuration problem common in cloud environments, rather than a code logic error.

---

## 5. Challenges and Solutions

### Challenge 1: Frontend-Backend Connectivity in Codespaces
**Description:** The React frontend could not communicate with the FastAPI backend, resulting in "Connection Refused" errors.

**Initial Approach:** Tried using `localhost` in the fetch calls, which failed because the services were running in a containerized environment with specific port forwarding rules.

**Solution:** Configured a proxy in `vite.config.js` to redirect `/api` requests to the backend port, and updated the Vite server to bind to `0.0.0.0` to allow external access.

**Lesson Learned:** In cloud development environments like Codespaces, explicit network binding and proxy configuration are essential for multi-service applications.

---

### Challenge 2: AI Model Availability
**Description:** The initial implementation used `gemini-pro`, which returned 404 errors, likely due to deprecation or regional availability.

**Initial Approach:** Tried different model names blindly (`gemini-1.5-flash`, etc.).

**Solution:** Used a Python script to query the Gemini API for the list of *currently available* models, identifying `gemini-2.0-flash` as the correct active model version.

**Lesson Learned:** Always verify external API capabilities programmatically rather than relying on potentially outdated documentation.

---

### Challenge 3: Structured Data from LLMs
**Description:** The AI would sometimes return Markdown text or conversational filler instead of pure JSON, breaking the frontend parser.

**Initial Approach:** Asked for "JSON format" but didn't specify the schema strictly.

**Solution:** Refined the prompt to include a strict JSON schema example and added a parsing logic in Python to strip Markdown code blocks (```json ... ```) before parsing.

**Lesson Learned:** LLMs require robust post-processing and very explicit formatting instructions to be reliable parts of a software pipeline.

---

## 6. Impact Reflection

### Development Speed
AI tools drastically accelerated the development of this project. Setting up the boilerplate for a full-stack application (FastAPI + React + Vite) took minutes instead of hours. The ability to generate the Pydantic models and the initial mock service allowed me to visualize the data flow immediately. I estimate that the initial setup and "Hello World" integration were completed 3-4x faster than manual coding.

### Code Quality
The code quality is generally high, with strong typing (Python type hints), modular design (separation of `itinerary_service`, `rag_service`, `db_service`), and proper environment configuration. The AI suggested using Pydantic for data validation, which prevents many runtime errors. However, I had to manually intervene to fix specific configuration issues (like CORS and host binding) that the AI's generic advice didn't initially catch for this specific environment.

### Future Projects
In future projects, I would implement the RAG system with a proper vector database (like ChromaDB) from the start, rather than a JSON file, to allow for semantic search rather than just keyword matching. I would also invest more time in "evals" - creating a test suite to automatically verify that the AI's JSON output matches the expected schema, rather than finding out at runtime. This experience confirmed that AI is a powerful accelerator but requires a "human in the loop" for architectural decisions and debugging environment-specific issues.

---

## Summary

**Total Pages:** 3

**Key Achievements:**
- ✓ Documented all AI tools used
- ✓ Applied multiple prompting techniques
- ✓ Implemented [MCP/RAG] for [development/app features]
- ✓ Provided concrete examples of effective prompts
- ✓ Reflected on challenges and learning outcomes
- ✓ Analyzed impact on development speed and code quality

---

**Declaration:** I confirm that I understand all code in my project and can explain any section during demonstrations. I have used AI tools responsibly and documented their usage accurately.
