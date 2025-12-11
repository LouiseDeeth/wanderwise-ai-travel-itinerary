# AI-USAGE Documentation

## 1. AI Tools Used

Before development began, I used ChatGPT, Claude, and Gemini to analyse the project brief and propose a suitable architecture. Their guidance helped define the stack (FastAPI, React/Vite, Supabase, RAG), which prevented redesign later and allowed the project to start with a clear structure.

- **GitHub Copilot** - Primary coding assistant for boilerplate code (FastAPI/React), debugging (CORS, port binding), and code refactoring
- **Google Gemini API** - Core AI model generating itineraries enhanced with RAG context.
- **Claude (Anthropic)** - Helped with complex reasoning, architectural choices, and implementing the MCP server.
- **ChatGPT** - Used for early planning, debugging, and generating initial travel tips for the RAG knowledge base.

---

## 2. Prompting Techniques Applied

**Few-Shot Learning:** Provided example JSON outputs during early testing so the AI learned to produce valid, structured itinerary data. This reduced frontend parsing errors.

**Chain-of-Thought Prompting:** Broke complex tasks into steps (e.g., 1. folder structure → 2. FastAPI setup → 3. frontend init → 4. AI integration). This kept Copilot and ChatGPT focused and prevented mixed or confusing output.

**Prompt Refinement Iterations:** Started with a simple prompt (“Create a travel itinerary”) but refined it to include duration, budget, interests, and a strict JSON schema. This produced reliable output for the API.

**Context-Aware Prompting:** Integrated the RAG system by injecting locally retrieved travel tips into prompts. This produced itineraries that felt personalised rather than generic.

**Role Prompting:** Told the AI to act as an “expert travel planner,” improving tone, recommendations, and day-by-day structure.

---

## 3. Advanced Technique Implementation

**I implemented:** ✅ MCP (Model Context Protocol)  ✅ RAG (Retrieval-Augmented Generation)

**I used this technique:** ☐ For Development (to help me code)  ✅ In My App (as a user feature)

---

### MCP (Model Context Protocol) Implementation

**MCP Server Used:** Custom Python MCP server (FastMCP)

**Tools Exposed:**
1.  `get_travel_tips`- retrieves RAG-enhanced travel knowledge
2.  `get_weather_forecast` - fetches live weather data via wttr.in
3.  `get_exchange_rate` - retrieves currency exchange rates via open.er-api.com

 These tools can be discovered and executed by MCP-compatible clients such as Claude Desktop.

**Why MCP Matters:**
It allows AI agents to access real data from the app—travel tips, weather, currency—making the system interoperable with external AI tools.

**File:** `backend/mcp_server.py`

#### MCP Implementation Evidence
**Screenshot 1: Server Startup**

![MCP Server Running](./screenshots/mcp-server-running.png)

**Screenshot 2: Tool Implementations**

![MCP Tool Implementations](./screenshots/mcp-tool-implementations.png)

---

### RAG (Retrieval-Augmented Generation) Implementation
Instead of a vector database, I implemented a lightweight JSON-based RAG system that works well in Codespaces.
`knowledge_base.json` stores curated tips indexed by destination and category.

`retrieve_context()` performs:
- Destination matching
- Interest-based filtering
- Keyword extraction

RAG context is injected into the Gemini prompt before generating itineraries.

#### How RAG Improves the App
Users receive itineraries enriched with:

- Recommend hidden gems
- Prioritise attractions based on interests
- Produce more realistic, personalised itineraries

#### RAG Evidence (Screenshots)

**Screenshot 1 – RAG successfully retrieving local context**

![RAG Retrieval Screenshot](./screenshots/rag_retrieval.png)

**Screenshot 2 – Knowledge Base Used for RAG**

This screenshot shows part of the knowledge_base.json file used by my RAG system.
It contains curated travel tips for destinations such as Paris, London, Tokyo, and Rome.

![Knowledge Base Screenshot](./screenshots/knowledge_base.png)

---

## 4. Effective Prompts Examples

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

### Challenge 1: Frontend–Backend Connectivity in Codespaces
**Description:**  
The React frontend could not communicate with the FastAPI backend and showed “Connection Refused” / “Failed to fetch” errors. This happened because the app was running inside GitHub Codespaces with containerised services and port forwarding.

**Initial Approach:**  
I tried calling the backend directly using `http://localhost:8000` from the frontend, assuming it would work the same as a local machine.

**Solution:**  
- Configured a proxy in `vite.config.js` to redirect `/api` requests to the backend port  
- Updated the Vite dev server to bind to `0.0.0.0`  
- Ensured the correct ports were published in Codespaces  

**Lesson Learned:**  
In cloud environments like Codespaces, you must explicitly configure networking and proxies for multi-service apps. Using `localhost` alone is not enough.

---

### Challenge 2: AI Model Availability
**Description:**  
The initial implementation used `gemini-pro`, which started returning 404 errors, most likely due to deprecation or regional availability.

**Initial Approach:**  
I tried swapping in other model names manually (`gemini-1.5-flash`, `gemini-1.5-flash-latest`, etc.), but most of them failed with similar errors.

**Solution:**  
Implemented an auto-discovery system that:
1. Lists available models on startup using genai.list_models()
2. Tries multiple model variations automatically
3. Falls back to enhanced mock data if all models fail
4. Logs which model succeeds for debugging

This resilient approach ensures the app remains functional even when specific model names change or become unavailable.

**Lesson Learned:**  
Model names and availability change over time. Instead of guessing, it is better to discover supported models programmatically and update the configuration based on real API responses.

---

### Challenge 3: Structured Data from LLMs
**Description:**  
The AI sometimes returned Markdown or conversational text instead of strict JSON, which caused parsing errors in the frontend.

**Initial Approach:**  
I only asked the model to “return JSON”, which still produced extra text, comments, or code fences.

**Solution:**  
- Refined the prompt to include a strict JSON schema example  
- Added instructions such as “respond with JSON only, no Markdown or explanations”  
- Implemented backend logic to strip ```json code fences before calling `json.loads()`  

**Lesson Learned:**  
LLMs are naturally verbose and will often include explanations unless you are very explicit. When you need machine-readable output, you must tightly control the prompt and add defensive parsing on the backend.

---

## 6. Impact Reflection

**Development Speed:** AI accelerated development 3-4× faster. Full-stack setup (FastAPI + React + Vite) took minutes instead of hours. Copilot auto-generated Pydantic models, mock services, and routing, enabling frontend testing before AI integration was complete.

**Code Quality:** AI improved consistency through strong typing, modular service files, and organized models. However, environment-specific issues (Codespaces networking, model deprecation) required manual debugging, highlighting the need for human oversight.

**Future Projects:** Would implement vector database (ChromaDB) for semantic search and automated "evals" for AI output validation. This project demonstrated AI as a powerful accelerator that still requires human judgment for architecture, debugging, and production reliability.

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
