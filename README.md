[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-2972f46106e565e64193e422d61a12cf1da4916b45550586e14ef0a7c637dd04.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=21774290)
# WanderWise - AI Travel Itinerary Builder

**Title:** WanderWise - AI Travel Itinerary Builder  
**Name:** Louise Deeth  
**Student ID:** G00424657  
**Link to Screencast:** https://atlantictu-my.sharepoint.com/:v:/g/personal/g00424657_atu_ie/IQCbQnLXPn3lRKz4awL3aohPASaVuQ9tu3TRCuMGTHf-ubQ

## 📚 Documentation

- **[AI-USAGE.md](./AI-USAGE.md)** - Detailed documentation of AI-assisted programming techniques used in this project

---

## 🌍 Application Overview

**WanderWise** is an AI-powered travel itinerary generator that creates personalized day-by-day travel plans based on user preferences.

### Key Features:
- **AI-Generated Itineraries**: Custom travel plans powered by Google Gemini AI
- **RAG Integration**: Retrieval-Augmented Generation using local travel knowledge base for enhanced recommendations
- **Multi-Currency Support**: Choose from USD, EUR, GBP, JPY, AUD, CAD
- **Theme Customization**: 9 visual themes to personalize the app experience
- **Saved Trips**: View, manage, and delete your saved itineraries
- **Supabase Integration**: Cloud database for persistent storage of trips
- **Responsive Design**: Works on desktop and mobile devices

---

## 📸 UI Showcase

Below are screenshots demonstrating the core features and professional UI design of WanderWise.

---

### 🧭 Dashboard – Itinerary Generator
Users enter destination, dates, budget, interests, and travel style.  
This screen sends a request to the AI backend to generate a personalised itinerary.

![Dashboard](./screenshots/dashboard.png)

---

### 🌤️ Live Weather + AI-Generated Itinerary
Displays:
- Live weather updates (emoji changes dynamically based on conditions)
- AI-generated day-by-day travel itinerary
- Local tips provided through the RAG system

![Itinerary](./screenshots/itinerary.png)

---

### 💼 My Trips – Saved Itineraries
Users can view previously generated itineraries stored in Supabase.  
Trips can also be deleted via the UI.

![My Trips](./screenshots/mytrips.png)

---

### 🎨 Theme Selection Page
Nine beautiful colour themes allow full visual customization of the app.

![Themes](./screenshots/themes.png)

---

### 💱 Currency Settings
Users can select from multiple currencies (USD, EUR, GBP, JPY, AUD, CAD).  
The active currency is visually highlighted.

![Currency](./screenshots/currency.png)

---

### 📄 Trip Detail View
Displays the full itinerary with:
- Estimated costs  
- Weather summary  
- Daily schedule breakdown  

![Trip Detail](./screenshots/tripdetail.png)

---

## 🚀 Running the Application

### Quick Start (Recommended)
From the project root directory, run:
```bash
./start.sh
```
This will automatically start both the backend and frontend servers.

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:8000

To stop the servers:
```bash
pkill -f 'uvicorn|vite'
```

---

### Manual Setup

#### Prerequisites
- Python 3.10+
- Node.js 18+ and npm
- GitHub Codespaces (recommended) or local development environment

#### Environment Variables
Create a `.env` file in the project root with:
```env
GEMINI_API_KEY=your_gemini_api_key
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_key
```

#### Backend Setup (Python/FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend Setup (React/Vite)
```bash
cd frontend
npm install
npm run dev
```

---

## 🏗️ Application Architecture

### System Architecture Diagram
```mermaid
graph TB
    subgraph "Frontend (React + Vite)"
        A[User Interface] --> B[Dashboard]
        A --> C[My Trips]
        A --> D[Themes<br/>Client-side only]
        A --> E[Currency]
    end
    
    subgraph "Backend (FastAPI)"
        F[API Endpoints] --> G[Itinerary Service]
        F --> H[RAG Service]
        F --> I[Weather Service]
        F --> J[Database Service]
        
        G --> K[Gemini API]
        G --> H
        H --> L[Knowledge Base JSON]
        I --> M[wttr.in API]
        I --> N[Exchange Rate API]
        J --> O[Supabase]
        
        G -.-> J
    end
    
    subgraph "MCP Server"
        P[MCP Tools] --> H
        P --> I
    end
    
    B --> F
    C --> F
    E --> F
    
    B -.-> I
    
    style A fill:#0EA5E9
    style F fill:#10B981
    style P fill:#F59E0B
```

**Data Flow:**
1. User inputs preferences on Dashboard
2. Frontend sends POST to `/api/generate-itinerary` and parallel GET to `/api/weather/{city}`
3. Backend retrieves RAG context from knowledge base
4. Gemini generates itinerary using RAG context + user preferences
5. Weather data fetched from wttr.in API
6. Itinerary automatically saved to Supabase database
7. Results returned and displayed to user
8. My Trips page fetches saved itineraries from `/api/itineraries`
9. Currency page gets exchange rates from `/api/exchange-rate`

### Technology Stack
| Layer | Technology |
|-------|------------|
| Frontend | React 18 + Vite |
| Backend | Python 3 + FastAPI |
| AI | Google Gemini API |
| Database | Supabase (PostgreSQL) |
| Weather API | wttr.in |
| MCP | FastMCP Server |
| Styling | CSS with CSS Variables for theming |

### Project Structure
```
├── backend/
│   ├── main.py              # FastAPI app with API endpoints
│   ├── models.py            # Pydantic data models
│   ├── itinerary_service.py # AI itinerary generation logic
│   ├── rag_service.py       # RAG context retrieval
│   ├── db_service.py        # Supabase database operations
│   ├── weather_service.py   # Weather API integration
│   ├── mcp_server.py        # MCP Server implementation
│   ├── data/
│   │   └── knowledge_base.json  # RAG knowledge base
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx          # Main app with routing & state
│   │   ├── Auth.jsx         # Authentication wrapper
│   │   ├── supabaseClient.js # Supabase client config
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx    # Itinerary generation form
│   │   │   ├── MyTrips.jsx      # Saved trips display
│   │   │   ├── ThemePage.jsx    # Theme selection
│   │   │   ├── CurrencyPage.jsx # Currency selection
│   │   │   └── SignIn.jsx       # Login page
│   │   ├── components/
│   │   │   └── Header.jsx   # Navigation header
│   │   └── assets/          # Images and logos
│   └── vite.config.js       # Vite config with API proxy
├── start.sh                 # Quick start script
├── AI-USAGE.md              # AI tools documentation
└── README.md                # This file
```

### API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/api/generate-itinerary` | Generate new itinerary |
| GET | `/api/itineraries` | Get all saved trips |
| DELETE | `/api/itineraries/{id}` | Delete a saved trip |
| GET | `/api/weather/{city}` | Get live weather for destination |
| GET | `/api/exchange-rate` | Get currency exchange rates |

### Pages Overview
1. **Dashboard** (`/`) - Main page with itinerary generation form
2. **My Trips** (`/my-trips`) - View and manage saved itineraries
3. **Themes** (`/themes`) - Select from 9 color themes
4. **Currency** (`/currency`) - Choose preferred currency

---

## ✅ Minimum Project Requirements

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| Python Backend | ✅ | FastAPI with AI/RAG/database logic |
| BaaS Integration | ✅ | Supabase for trip storage |
| AI Integration | ✅ | Google Gemini API |
| Advanced AI Technique | ✅ | RAG with local knowledge base |
| Code Comments | ✅ | JSDoc comments on all pages |
| Regular Commits | ✅ | Multiple commits per session |
| AI-USAGE.md | ✅ | Comprehensive documentation |
| Screencast | 🔲 | (To be completed) |
| **BONUS: UI/UX** | ✅ | **Professional-grade design (9.25/10)** |
| **BONUS: Themes** | ✅ | **9 customizable themes** |
| **BONUS: Weather** | ✅ | **Live weather integration** |

---

## ⭐ Features Above and Beyond

- **9 Custom Themes**: Including light/dark modes with full color palette previews
- **Live Weather Integration**: Real-time weather data with emoji indicators
- **Multi-Currency Support**: 6 currencies with proper symbol display
- **Premium Trip Details Modal**: Card-based timeline layout with glassmorphism
- **Responsive Mobile Design**: Fully mobile-optimized interface
- **MCP Server Implementation**: Model Context Protocol integration for extended capabilities
- **Auto-Discovery Model Selection**: Automatic fallback for Gemini API compatibility
- **Quick Start Script**: One-command development setup
- **Graceful Error Handling**: Fallback systems for API failures
- **Professional UI/UX**: Industry-standard design patterns and animations

---

## 🔧 Development Notes

### Challenges Solved
1. **CORS in Codespaces**: ✅ Configured Vite proxy and FastAPI CORS middleware
2. **Gemini API Compatibility**: ✅ Implemented auto-discovery with multiple model fallbacks
3. **Weather API Integration**: ✅ Parallel API calls with Promise.all for optimal performance
4. **Supabase Schema**: ✅ Extended database schema for currency support
5. **Dark Mode Colour Preview**: ✅ Accurate theme previews showing actual palette colours

### Future Enhancements
- Vector embeddings for RAG semantic search
- PDF export functionality
- Interactive map integration for locations
- Multi-language support
- Social sharing features

---

## 📖 Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Supabase Documentation](https://supabase.com/docs)
- [Google Gemini API](https://ai.google.dev/)
- [GitHub Copilot](https://github.com/features/copilot)
