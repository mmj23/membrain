# 🧠 Membrain

**Membrain** — Capture your thoughts, connect your ideas.

A personal note-taking app that works like your brain: fast, connected, and always accessible.

Built for MMG 💰

## Features

✅ **Quick Capture** — Just type and save, like texting yourself  
✅ **Auto-Tagging** — Use #hashtags, Membrain organizes them automatically  
✅ **Neural Search** — Find any thought instantly  
✅ **Tag Connections** — Filter and connect related ideas  
✅ **Clean Interface** — Minimal, distraction-free, brain-friendly design  
✅ **Persistent Memory** — SQLite database remembers everything  

## The Concept

Your brain makes connections. Membrain does too.

- Type a thought with **#hashtags**
- Membrain extracts and organizes
- Search across all your mental connections
- Build a web of ideas over time

## Tech Stack

- **Backend:** Node.js + Express
- **Database:** SQLite (persistent storage)
- **Frontend:** Vanilla HTML/CSS/JavaScript
- **Design:** Clean, neural-inspired UI

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm

### Setup

1. **Clone/download:**
   ```bash
   cd membrain
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development:
   ```bash
   npm run dev
   ```

4. **Open browser:**
   Navigate to `http://localhost:3000`

## Usage

### Creating Notes
- Type in the capture area
- Add #hashtags anywhere (e.g., "New watch idea #tudor #grail")
- Press Ctrl+Enter or click Add
- Membrain organizes automatically

### Finding Ideas
- **Search box:** Find by any word or phrase
- **Tag filters:** Click hashtags to see connected thoughts
- **All filter:** View your entire mental archive

### Managing Thoughts
- Notes show creation time
- Delete with one click
- Tags are automatically extracted and sorted

## Data Storage

All your thoughts live in `notes.db` (SQLite) — created automatically on first run. Your Membrain grows with you.

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | Get all notes (opt: `?search=text&tag=tag`) |
| POST | `/api/notes` | Create new thought `{ "content": "..." }` |
| GET | `/api/notes/:id` | Retrieve specific thought |
| DELETE | `/api/notes/:id` | Remove a thought |
| GET | `/api/tags` | Get all unique hashtags |

## Future Features

Membrain is built to expand:

- 🔗 **Webhook integrations** — Connect to other apps
- 📅 **Calendar sync** — Link thoughts to events
- ✅ **Task connections** — Todoist, Notion integration
- 🤖 **AI suggestions** — Smart tag recommendations

## Customization

- **Database:** Modify `database.js` for new fields
- **API:** Extend `server.js` with new endpoints
- **UI:** Edit files in `public/` to change the vibe

## Why Membrain?

Your brain doesn't file things alphabetically. It makes connections, follows threads, sparks ideas. Membrain works the same way — capture quickly, connect naturally, find instantly.

---

**Built with 🧠 for MMG**

*"The mind is not a vessel to be filled but a fire to be kindled."* — Plutarch