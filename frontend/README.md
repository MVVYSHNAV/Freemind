# FreeMind 🧠

> **Think First, Code Second**

A curiosity-first, interest-driven programming learning platform that teaches students to deeply understand programming fundamentals by connecting every concept to their personal interests.

![FreeMind Interface](/home/vyshnav/.gemini/antigravity/brain/100ec608-8a96-46d1-a863-fca9618f10e9/learning_interface_mockup_1770975414772.png)

## 🎯 Core Philosophy

**Interest → Problem → Concept → Code → Internal Working**

FreeMind doesn't teach syntax first. It teaches **thinking first**.

### Rules

❌ No memorization  
❌ No shallow explanations  
✅ Logical and visual  
✅ Emotionally connected  

A lesson is **incomplete** if a student cannot explain:
- Why this concept was invented
- What breaks without it
- How the computer executes it internally

## ✨ Features

### Persistent Two-Panel Layout
- **Side Panel (30%)**: Mental map with learning tree, progress tracker, interest badge
- **Wide Panel (70%)**: Deep understanding space with 8-step lesson structure

### 8-Step Learning Framework

1. **Interest Hook**: Engage curiosity with passion-related question (NO CODE)
2. **The Problem**: Explain real-world challenge in plain English
3. **The Concept**: Human-friendly explanation with analogies
4. **The Code**: Syntax with interactive line-by-line explanations
5. **Why This Exists**: Historical context (MANDATORY)
6. **Under the Hood**: Toggle-able internal visualization
7. **Make You Think**: Prediction questions before revealing answers
8. **Interactive Playground**: Live code editor with execution

### Interest Adaptation

Learn through your passion:
- 🎮 **Gaming**: Variables = Player Score, Loops = Enemy Waves
- 🎵 **Music**: Variables = Beat Tempo, Loops = Chorus Repeat
- 🎨 **Drawing**: Variables = Brush Size, Loops = Pattern Draw
- 🎭 **Acting**: Variables = Scene Number, Loops = Rehearsal Runs
- ⚽ **Sports**: Variables = Team Score, Loops = Training Laps

## 🚀 Quick Start

### Installation

```bash
cd /home/vyshnav/freemind
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 🏗️ Tech Stack

**Frontend**:
- React 18+ with Vite
- Tailwind CSS
- shadcn/ui components
- Zustand (state management)
- React Router
- Monaco Editor
- Lucide React icons

**Backend (Future)**:
- Frappe Framework
- Frappe LMS
- Frappe Resource API

## 📂 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   └── MainLayout.jsx          # Two-panel layout
│   ├── SidePanel/                  # Left panel components
│   │   ├── LearningPathTree.jsx
│   │   ├── ProgressTracker.jsx
│   │   ├── InterestBadge.jsx
│   │   └── WhyAmIHereButton.jsx
│   ├── LessonContent/              # Right panel - 8 steps
│   │   ├── InterestHook.jsx
│   │   ├── ProblemSection.jsx
│   │   ├── ConceptSection.jsx
│   │   ├── CodeSection.jsx
│   │   ├── WhyThisExists.jsx       # Mandatory historical context
│   │   ├── UnderTheHood.jsx
│   │   ├── ThinkingQuestion.jsx
│   │   └── InteractivePlayground.jsx
│   └── ui/                         # shadcn/ui components
├── pages/
│   ├── Onboarding.jsx              # 3-step onboarding
│   └── Learn.jsx                   # Main learning page
├── store/
│   └── useLearningStore.js         # Zustand state
├── data/
│   └── interestMap.json            # Interest-concept mappings
└── utils/
    └── interestAdapter.js          # Adaptation utilities
```

## 🎨 Design Principles

### Visual Excellence
- Rich aesthetics with vibrant colors
- Dark mode support
- Smooth animations and transitions
- Modern typography (Inter font)

### Educational Philosophy
- **Curiosity first**: Hook with engaging questions
- **Context matters**: Always explain "why"
- **Safe experimentation**: Playground has no consequences
- **Emotional connection**: Link to student interests

## 📚 Documentation

- [Walkthrough](file:///home/vyshnav/.gemini/antigravity/brain/100ec608-8a96-46d1-a863-fca9618f10e9/walkthrough.md) - Complete feature overview and testing guide
- [Implementation Plan](file:///home/vyshnav/.gemini/antigravity/brain/100ec608-8a96-46d1-a863-fca9618f10e9/implementation_plan.md) - Technical architecture and roadmap
- [Task Breakdown](file:///home/vyshnav/.gemini/antigravity/brain/100ec608-8a96-46d1-a863-fca9618f10e9/task.md) - Development checklist

## 🎓 Current Lesson Content

### Variables (Complete)
- All 8 steps implemented
- 5 interest variations (Gaming, Music, Drawing, Acting, Sports)
- Interactive code playground
- Historical context included

### Future Lessons
- Data Types
- Conditions (if/else)
- Loops (for, while)
- Functions
- Arrays
- Objects

## 🔮 Roadmap

### Phase 1: MVP ✅ **COMPLETE**
- Two-panel layout
- Onboarding flow
- 8-step lesson structure
- Interest adaptation
- Mock data layer

### Phase 2: Frappe Integration
- Connect to Frappe LMS
- Student progress syncing
- Lesson content management
- Authentication flow

### Phase 3: AI Assistant
- Context-aware chatbot
- LLM integration (OpenAI/Claude)
- Interest-adapted explanations
- Senior developer tone

### Phase 4: Enhanced Features
- Step-by-step code execution
- More lesson concepts
- Achievements system
- Peer comparison

## 🧪 Testing

### Manual Testing

1. Start the dev server: `npm run dev`
2. Navigate to http://localhost:5173
3. Complete onboarding flow
4. Explore lesson content
5. Try the interactive playground

See [walkthrough.md](file:///home/vyshnav/.gemini/antigravity/brain/100ec608-8a96-46d1-a863-fca9618f10e9/walkthrough.md) for detailed testing checklist.

## 🎯 Success Criteria

The platform succeeds when students can:
- ✅ Explain **why** a concept exists
- ✅ Understand **how** it works internally
- ✅ **Connect** programming to their passion
- ✅ Ask deeper "why" questions naturally

## 🛠️ Development

### Adding New Concepts

1. Add to `src/data/interestMap.json`
2. Create mock lesson data
3. Add to learning path tree
4. Test all 8 steps

### Adding New Interests

1. Update `src/utils/interestAdapter.js`
2. Add emoji mapping
3. Add examples in `interestMap.json`
4. Update onboarding UI

## 📝 Notes for Content Creators

### Required in Every Lesson
- [ ] Interest hook (no code!)
- [ ] Problem explanation
- [ ] Concept in plain English
- [ ] Code with line-by-line breakdown
- [ ] Historical context (mandatory!)
- [ ] Internal visualization
- [ ] Thinking question
- [ ] Interactive playground

### Quality Guidelines
- No jargon before code section
- No "just remember this" shortcuts
- Always explain "why"
- Connect to student interest

## 🤝 Contributing

When contributing, ensure:
- Follow the 8-step structure
- Include historical context
- Test with all interests
- Maintain design consistency

## 📄 License

[Add your license here]

## 🙏 Acknowledgments

Built with modern web technologies and inspired by educational principles that prioritize understanding over memorization.

---

**Status**: ✅ MVP Complete and Running  
**Access**: http://localhost:5173  

**Start learning**: Complete onboarding → Choose your passion → Think first, code second! 🚀
