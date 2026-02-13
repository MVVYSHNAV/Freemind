# FreeMind Learning Platform

> **Think First, Code Second** - A curiosity-first, interest-driven programming learning platform

🎯 **Location**: `/home/vyshnav/freemind/freelms-bench/apps/freeminddev/`

---

## 🚀 Quick Start

### Start the Application

```bash
cd /home/vyshnav/freemind/freelms-bench
bench start
```

**Access**: http://freemindlearn:8000/freemind

### Development Workflow

#### Frontend Changes

```bash
# Edit React components in:
cd /home/vyshnav/freemind/freelms-bench/apps/freeminddev/frontend/src/

# After changes, rebuild:
cd /home/vyshnav/freemind/freelms-bench/apps/freeminddev/frontend
npm run build

# Refresh browser to see changes
```

#### Backend Development

```bash
# Access Frappe Desk to create doctypes:
http://freemindlearn:8000/desk

# Create API endpoints in:
# apps/freeminddev/freeminddev/api.py
```

---

## 📂 Project Structure

```
freelms-bench/apps/freeminddev/
├── frontend/                       # React app (development)
│   ├── src/
│   │   ├── components/            # All React components
│   │   ├── pages/                 # Onboarding & Learn pages
│   │   ├── store/                 # Zustand state
│   │   ├── data/                  # Interest mappings
│   │   └── utils/                 # Helpers
│   ├── package.json
│   └── vite.config.js             # → Builds to ../freeminddev/public/
│
├── freeminddev/
│   ├── public/
│   │   └── frontend/
│   │       └── dist/              # Production build (auto-served)
│   ├── www/
│   │   ├── freemind.html          # Entry page
│   │   └── freemind.py            # Page context
│   ├── hooks.py                   # home_page = "freemind"
│   └── api.py                     # Backend endpoints (create this)
│
├── INTEGRATION.md                 # Detailed integration guide
└── README.md                      # This file
```

---

## ✨ Features

### 🎓 8-Step Learning Framework

Every lesson follows this pedagogical structure:

1. **Interest Hook**: Engage with passion-related question (NO CODE)
2. **The Problem**: Real-world challenge explanation
3. **The Concept**: Plain English with analogies
4. **The Code**: Syntax with line-by-line breakdowns
5. **Why This Exists**: Historical context (MANDATORY)
6. **Under the Hood**: Internal visualizations (toggleable)
7. **Thinking Questions**: Prediction-based learning
8. **Interactive Playground**: Monaco Editor with live execution

### 🎯 Interest Adaptation

Learn through your passion:
- 🎮 Gaming → Variables = Player Score
- 🎵 Music → Variables = Beat Tempo
- 🎨 Drawing → Variables = Brush Size
- 🎭 Acting → Variables = Scene Number
- ⚽ Sports → Variables = Team Score

### 🎨 UI Components

- **Two-Panel Layout**: 30% mental map + 70% learning space
- **Side Panel**: Learning tree, progress tracker, interest badge
- **Wide Panel**: All 8 lesson steps
- **Monaco Editor**: Professional code playground

---

## 🔧 Tech Stack

**Frontend**:
- React 18+ with Vite
- Tailwind CSS + shadcn/ui
- Zustand (state management)
- React Router
- Monaco Editor

**Backend**:
- Frappe Framework v16
- ERPNext (installed)
- MariaDB
- Redis

---

## 📝 Next Steps

### Phase 2: Backend Integration

#### 1. Create Doctypes

Access Frappe Desk and create:

- **Student Profile**
  - student_name (Data)
  - email (Data)
  - selected_interests (Table Multi-Select)
  - preferred_language (Select: JavaScript, Python)

- **Student Progress**
  - student (Link: Student Profile)
  - lesson (Data)
  - completion_percentage (Percent)
  - time_spent_seconds (Int)
  - weak_concepts (Small Text)

- **Lesson Content**
  - lesson_id (Data)
  - title (Data)
  - concept (Select: variable, loop, function...)
  - content_json (Long Text)

#### 2. Create API Endpoints

```python
# In: freeminddev/freeminddev/api.py
import frappe

@frappe.whitelist(allow_guest=True)
def get_lesson(lesson_id):
    lesson = frappe.get_doc('Lesson Content', lesson_id)
    return lesson.as_dict()

@frappe.whitelist()
def save_progress(lesson_id, completion):
    student = frappe.session.user
    frappe.get_doc({
        'doctype': 'Student Progress',
        'student': student,
        'lesson': lesson_id,
        'completion_percentage': completion
    }).insert()
    return {'success': True}
```

#### 3. Connect React to Frappe

```javascript
// In React components, replace mock data:
const fetchLesson = async (lessonId) => {
  const response = await fetch(
    `/api/method/freeminddev.freeminddev.api.get_lesson?lesson_id=${lessonId}`
  );
  const data = await response.json();
  return data.message;
};
```

### Phase 3: Enhanced Features

- [ ] Frappe LMS integration
- [ ] AI tutor with LLM
- [ ] More lesson concepts (arrays, objects, functions)
- [ ] Step-by-step code execution
- [ ] Achievement system
- [ ] Analytics dashboard

---

## 🧪 Current Status

✅ **Complete**:
- React frontend with all 8 lesson steps
- Interest adaptation engine
- Onboarding flow
- Monaco Editor playground
- Frappe integration
- Production build setup
- App installed on site `freemindlearn`

⏳ **Next**:
- Custom Frappe doctypes
- Backend API endpoints
- Connect React to Frappe APIs
- Authentication integration

---

## 📚 Documentation

- [INTEGRATION.md](file:///home/vyshnav/freemind/freelms-bench/apps/freeminddev/INTEGRATION.md) - Detailed Frappe setup
- [Walkthrough](file:///home/vyshnav/.gemini/antigravity/brain/100ec608-8a96-46d1-a863-fca9618f10e9/walkthrough.md) - Complete feature guide 
- [Implementation Plan](file:///home/vyshnav/.gemini/antigravity/brain/100ec608-8a96-46d1-a863-fca9618f10e9/implementation_plan.md) - Technical architecture

---

## 🐛 Troubleshooting

**React changes not showing**:
```bash
cd frontend && npm run build
# Then refresh browser
```

**Bench won't start (port conflict)**:
```bash
# Kill existing processes
pkill -f redis-server
lsof -ti:8000,11000,13000 | xargs kill -9
bench start
```

**App not accessible**:
```bash
# Verify app is installed
bench --site freemindlearn list-apps
# Should show: freeminddev
```

---

**Ready to teach students to think first, code second!** 🧠✨

Access at: **http://freemindlearn:8000/freemind**
