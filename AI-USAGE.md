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

**How AI Guided the Start of the Project**

Before writing any code, I used ChatGPT, Claude, and Gemini to analyse the module brief and propose suitable architectures. Their guidance helped me choose FastAPI, React/Vite, Supabase, and RAG as the core technology stack. Using AI at the planning stage prevented major redesigns later and allowed me to begin development with a clear architecture and file structure.

**AI Tools Used During Development:**
- **GitHub Copilot** - Used as the primary coding assistant for generating boilerplate code (FastAPI/React), debugging errors (CORS, port binding), and refactoring code structure.
- **Google Gemini API** - Integrated into the application as the core intelligence engine to generate personalised travel itineraries based on user prompts.
- **Claude (Anthropic)** - Used for complex problem solving and architectural advice. Specifically used to implement the Model Context Protocol (MCP) server and verify the connection with the Claude Desktop environment.
- **ChatGPT** - Used for initial brainstorming of the project architecture and understanding the requirements for a RAG-based travel planner. Also used to generate the initial seed data for the `knowledge_base.json` file, creating structured travel tips and 'hidden gems' to populate the RAG system.

---

## 2. Prompting Techniques Applied

Throughout the development of the project, I applied several AI prompting techniques introduced in the module. These techniques were essential for refining outputs, improving code quality, and ensuring that the AI-generated responses aligned with the project requirements.

#### Few-Shot Learning
During testing of the itinerary generation logic, I provided AI models with small examples of the JSON structure that the frontend required. While the final prompt no longer needed explicit examples, these early few-shot prompts helped guide the model toward producing consistent, valid JSON outputs. This significantly reduced parsing errors when integrating Gemini with the frontend.

#### Chain-of-Thought Prompting
To break down complex problems, I used step-by-step prompts that instructed the AI to work through the logic in phases. For example, when scaffolding the full-stack architecture, I prompted the AI to think through:

1. Creating the backend and frontend folder structure
2. Setting up FastAPI with virtual environments
3. Initializing the React/Vite frontend
4. Implementing AI and RAG features
   
This helped Copilot and ChatGPT avoid confusion and ensured that each part of the system was generated in a logical order.

#### Prompt Refinement Iterations
Many prompts required refinement before producing usable results. For itinerary generation, the initial prompt was simple (“Create a travel itinerary for Paris”), but this produced unstructured, conversational output. Through refinement, I updated the prompt to include:

- Duration
- Budget
- Interests
- A strict JSON schema
  
This ensured the AI returned structured data that the frontend could parse, which eliminated formatting issues and made the itinerary generation reliable.

#### Context-Aware Prompting
When implementing RAG, I added specific travel tips from the knowledge_base.json file directly into the prompt. This additional context allowed the AI to generate itineraries that felt more personalised and location-aware, incorporating “hidden gems” rather than generic travel advice. Providing relevant context upfront consistently improved the quality and usefulness of AI-generated content.

#### Other Techniques
**Role Prompting**: 
In several prompts, I assigned the model the role of an expert travel agent. This helped shape the tone, structure, and level of detail in the itineraries. Asking the AI to “act as a travel planner” produced more coherent day-by-day schedules and more realistic travel advice.

---

## 3. Advanced Technique Implementation

**I implemented:** ✅ MCP (Model Context Protocol)  ✅ RAG (Retrieval-Augmented Generation)

**I used this technique:** ☐ For Development (to help me code)  ✅ In My App (as a user feature)

---

### MCP (Model Context Protocol) Implementation

**1. What MCP Server did you use?**
I built a custom MCP server using the `mcp` Python SDK (FastMCP).

**2. How did you use it?**
The server (`backend/mcp_server.py`) exposes three tools:
1.  `get_travel_tips`- retrieves RAG-enhanced travel knowledge
2.  `get_weather_forecast` - fetches live weather data via wttr.in
3.  `get_exchange_rate` - retrieves currency exchange rates via open.er-api.com

 These tools can be discovered and executed by MCP-compatible clients such as Claude Desktop.

**3. Why is this useful?**
This allows AI agents to access real application data in real time, enabling tasks such as:

- Asking an AI assistant for personalised travel tips
- Checking weather conditions for any destination
- Retrieving exchange rates dynamically
- Debugging backend behaviour interactively

Although not exposed in the frontend UI, MCP enhances the application by enabling intelligent external tooling.

**4. Implementation Details:**
- **File:** `backend/mcp_server.py`
- **Tools:** `get_travel_tips`, `get_weather_forecast`, `get_exchange_rate`
- **Purpose:** Wraps external APIs and internal RAG logic and exposes them via MCP

Screenshots / Evidence

Screenshots demonstrating MCP tool discovery and execution in Claude Desktop are included in the screenshots/ folder.

---

### Option B: RAG (Retrieval-Augmented Generation) Implementation

I implemented a lightweight JSON-based RAG system rather than a full vector DB. This keeps the project simple, portable, and suitable for Codespaces where persistent storage and background services are limited.

I used a structured `knowledge_base.json` containing destination-specific tips. The RAG retrieval (in `rag_service.py`) performs keyword matchingbased on the user’s destination and interests, returning relevant context that is injected into the Gemini prompt.

#### How RAG Is Used in the App

RAG is used to add unique, location-specific knowledge to itineraries.

Gemini receives both the user inputs and the retrieved tips, allowing it to:

- Recommend hidden gems
- Prioritise attractions based on interests
- Produce more realistic, personalised itineraries

**Example:**
```
If a user chooses "Paris" and selects "food", RAG retrieves Paris-specific
culinary tips (e.g., Le Marais falafel street, must-try patisseries) to
enhance the generated schedule.

```

#### Knowledge Base Details
- **Format:** JSON
- **Destinations:** Paris, Tokyo, London, Rome
  **Type:** Tips, local highlights, cultural notes
- **Update Frequency:** Static file, easily extensible

#### Technical Implementation
```python
def retrieve_context(destination, interests):
    kb = load_knowledge_base()
    context = []
    dest_data = kb.get(destination.lower())
    if dest_data:
        # filtering by interest happens here
        pass
    return "\n".join(context)
```

#### RAG Evidence (Screenshots)

**Screenshot 1 – RAG successfully retrieving local context**

This screenshot shows my RAG retrieval system finding 3 relevant Paris travel tips and injecting them into the AI prompt. It demonstrates:

- Working JSON-based knowledge base
- Matching against destination + interests
- Correct formatting of retrieved context
- End-to-end AI pipeline (RAG → Gemini) functioning normally

![RAG Retrieval Screenshot](./screenshots/rag_retrieval.png)

**Screenshot 2 – Knowledge Base Used for RAG**

This screenshot shows part of the knowledge_base.json file used by my RAG system.
It contains curated travel tips for destinations such as Paris, London, Tokyo, and Rome.

Each entry has:

- destination
- category (e.g., food, history, nature)
- content (the actual tip)

This dataset is used to enhance AI-generated itineraries with local knowledge.

![Knowledge Base Screenshot](./screenshots/knowledge_base.png)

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
