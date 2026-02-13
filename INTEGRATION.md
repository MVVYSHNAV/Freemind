# FreeMind + Frappe Integration Guide

## ✅ Integration Complete!

Your React frontend has been successfully integrated with your Frappe app!

### What's Been Done

1. **Frontend Copy**: Copied entire React app to `freelms-bench/apps/freeminddev/frontend/`
2. **Dependencies**: Installed yarn packages in the frontend folder
3. **Vite Configuration**: Updated build output to Frappe public directory
4. **Production Build**: Built React app to `freeminddev/public/frontend/dist/`
5. **Web Page**: Created Frappe web page at `/freemind`
6. **Home Page**: Set FreeMind as the app home page in hooks.py

### Next Steps

#### 1. Install the App

```bash
cd /home/vyshnav/freemind/freelms-bench
bench --site freemind.localhost install-app freeminddev
```

#### 2. Start Frappe  

```bash
bench start
```

#### 3. Access FreeMind

Open your browser to:
- **Main App**: http://freemind.localhost:8000/freemind
- **OR** (if using port forwarding): http://localhost:8000/freemind

### File Structure

```
freelms-bench/apps/freeminddev/
├── frontend/                      # React app source
│   ├── src/                       # All React components
│   ├── package.json
│   ├── vite.config.js            # Build to Frappe public
│   └── ...
├── freeminddev/
│   ├── public/
│   │   └── frontend/
│   │       └── dist/              # Built React app (served as /assets/)
│   ├── www/
│   │   ├── freemind.html          # Entry point
│   │   └── freemind.py            # Page context
│   └── hooks.py                   # App configuration
```

### Development Workflow

#### Frontend Development

```bash
# Terminal 1: React dev server (for quick iteration)
cd /home/vyshnav/freemind/freelms-bench/apps/freeminddev/frontend
yarn run dev
# Access at: http://localhost:5173

# Terminal 2: When ready, build for Frappe
yarn run build
```

#### Frappe Development

```bash
# In bench directory
bench start
```

### Rebuilding Frontend

Whenever you make changes to the React app:

```bash
cd /home/vyshnav/freemind/freelms-bench/apps/freeminddev/frontend
yarn run build
# Refresh browser - Frappe will serve updated files
```

### Creating Frappe API Endpoints

Now you can create backend API endpoints in Frappe. Example:

```python
# freeminddev/freeminddev/api.py
import frappe

@frappe.whitelist(allow_guest=True)
def get_lessons():
    return {
        "lessons": [
            {"id": "variables", "title": "Variables"},
            {"id": "loops", "title": "Loops"}
        ]
    }
```

Then call from React:


### Creating Frappe Doctypes

Use Frappe desk to create custom doctypes:

```bash
# Access Frappe desk
http://freemind.localhost:8000/desk

# Create doctypes:
- Student Profile
- Student Progress
- Lesson Content
- etc.
```

### Troubleshooting

#### React app doesn't load
- Check build output exists: `ls -la freeminddev/public/frontend/dist/`
- Rebuild: `cd frontend && yarn run build`
- Check browser console for 404 errors

#### Frappe site not accessible
- Make sure bench is running: `bench start`
- Check site exists: `bench --site freemind.localhost list-apps`

#### Changes not reflecting
- Clear browser cache
- Rebuild frontend: `cd frontend && yarn run build`
 - Restart bench: `Ctrl+C` then `bench start`

### Production Deployment

When deploying to production:

1. Build minified frontend:
```bash
cd frontend && yarn run build
```

2. Bench build (if needed):
```bash
bench build --app freeminddev
```

3. Deploy Frappe site as usual

---

**Status**: ✅ Integration complete! Install app and start bench to access FreeMind through Frappe.
