# 📝 Mindchuk Clone

A personal note-taking app inspired by Mindchuk — text yourself notes with automatic hashtag tagging and powerful search.

Built for MMG 💰

## Features

✅ **Quick Note Taking** — Just type and save  
✅ **Automatic Tagging** — Use #hashtags in your notes, they get extracted automatically  
✅ **Full-Text Search** — Find any note instantly  
✅ **Tag Filtering** — View notes by specific tags  
✅ **Clean UI** — Minimal, distraction-free interface  
✅ **Persistent Storage** — SQLite database saves everything locally  

## Tech Stack

- **Backend:** Node.js + Express
- **Database:** SQLite
- **Frontend:** Vanilla HTML/CSS/JavaScript

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm

### Setup

1. **Clone/download the project:**
   ```bash
   cd mindchuk-clone
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## Usage

### Creating Notes
- Type in the text area
- Use #hashtags anywhere in your note (e.g., "Meeting with #team about #project")
- Click "Add Note" or press Ctrl+Enter (Cmd+Enter on Mac)

### Searching
- Use the search box to filter notes by content
- Results update as you type

### Filtering by Tags
- Click any tag button to show only notes with that tag
- Click "All" to see everything

### Deleting Notes
- Click the 🗑️ Delete button on any note
- Confirm the deletion

## Data Storage

All notes are stored in a local SQLite database file (`notes.db`) in the project directory. This file is created automatically when you first run the app.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | Get all notes (optional: `?search=text&tag=tagname`) |
| POST | `/api/notes` | Create a new note (body: `{ "content": "your note" }`) |
| GET | `/api/notes/:id` | Get a specific note by ID |
| DELETE | `/api/notes/:id` | Delete a note |
| GET | `/api/tags` | Get all unique tags |

## Future Integrations

This MVP is designed to be extended with integrations:

- 📅 **Calendar APIs** — Google Calendar, Outlook
- ✅ **Task Managers** — Todoist, Notion, Trello
- 💰 **Finance Apps** — Connect to budgeting tools
- 🔔 **Webhooks** — Custom integrations via webhook endpoints

## Customization

The app uses a simple architecture that's easy to extend:

- **Database:** Edit `database.js` to add new fields or tables
- **API:** Add new endpoints in `server.js`
- **UI:** Modify files in the `public/` folder

## License

MIT — Built with ❤️ for MMG

---

**Pro tip:** This app is perfect for tracking:
- Watch collection notes (#tudor #rolex #omega)
- Pokémon card acquisitions (#psa10 #altart)
- Financial goals (#debtfree #investing)
- Daily thoughts and ideas