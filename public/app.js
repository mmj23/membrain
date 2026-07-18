// Mindchuk Clone - Frontend JavaScript

const API_URL = '/api';

// State
let notes = [];
let allTags = [];
let currentFilter = { search: '', tag: '' };

// DOM Elements
const noteInput = document.getElementById('noteInput');
const addNoteBtn = document.getElementById('addNoteBtn');
const searchInput = document.getElementById('searchInput');
const tagsFilter = document.getElementById('tagsFilter');
const notesList = document.getElementById('notesList');
const notesCount = document.getElementById('notesCount');

// Initialize
async function init() {
  await loadNotes();
  await loadTags();
  setupEventListeners();
}

// Load all notes
async function loadNotes() {
  try {
    const params = new URLSearchParams();
    if (currentFilter.search) params.append('search', currentFilter.search);
    if (currentFilter.tag) params.append('tag', currentFilter.tag);
    
    const response = await fetch(`${API_URL}/notes?${params}`);
    notes = await response.json();
    renderNotes();
  } catch (error) {
    console.error('Error loading notes:', error);
    showError('Failed to load notes');
  }
}

// Load all tags
async function loadTags() {
  try {
    const response = await fetch(`${API_URL}/tags`);
    allTags = await response.json();
    renderTags();
  } catch (error) {
    console.error('Error loading tags:', error);
  }
}

// Create a new note
async function createNote() {
  const content = noteInput.value.trim();
  
  if (!content) {
    alert('Please enter some content');
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content })
    });
    
    if (response.ok) {
      noteInput.value = '';
      await loadNotes();
      await loadTags(); // Refresh tags in case new ones were added
    } else {
      throw new Error('Failed to create note');
    }
  } catch (error) {
    console.error('Error creating note:', error);
    showError('Failed to create note');
  }
}

// Delete a note
async function deleteNote(id) {
  if (!confirm('Are you sure you want to delete this note?')) {
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/notes/${id}`, {
      method: 'DELETE'
    });
    
    if (response.ok) {
      await loadNotes();
      await loadTags(); // Refresh tags
    } else {
      throw new Error('Failed to delete note');
    }
  } catch (error) {
    console.error('Error deleting note:', error);
    showError('Failed to delete note');
  }
}

// Render notes list
function renderNotes() {
  if (notes.length === 0) {
    notesList.innerHTML = `
      <div class="empty-state">
        <p>${currentFilter.search || currentFilter.tag ? 'No notes match your filters' : 'No notes yet. Start typing above!'}</p>
      </div>
    `;
    notesCount.textContent = '0 notes';
    return;
  }
  
  notesList.innerHTML = notes.map(note => `
    <div class="note-card">
      <div class="note-content">${escapeHtml(note.content)}</div>
      <div class="note-meta">
        <div class="note-tags">
          ${note.tags.map(tag => `<span class="note-tag">#${escapeHtml(tag)}</span>`).join('')}
        </div>
        <span class="note-date">${formatDate(note.created_at)}</span>
      </div>
      <div class="note-actions">
        <button class="btn-delete" onclick="deleteNote(${note.id})">🗑️ Delete</button>
      </div>
    </div>
  `).join('');
  
  notesCount.textContent = `${notes.length} note${notes.length !== 1 ? 's' : ''}`;
}

// Render tags filter
function renderTags() {
  // Keep the "All" button and label
  const allBtn = tagsFilter.querySelector('[data-tag=""]');
  const label = tagsFilter.querySelector('.filter-label');
  
  tagsFilter.innerHTML = '';
  tagsFilter.appendChild(label);
  tagsFilter.appendChild(allBtn);
  
  allTags.forEach(tag => {
    const btn = document.createElement('button');
    btn.className = 'tag-btn';
    btn.dataset.tag = tag;
    btn.textContent = `#${tag}`;
    if (currentFilter.tag === tag) {
      btn.classList.add('active');
    }
    btn.addEventListener('click', () => setTagFilter(tag));
    tagsFilter.appendChild(btn);
  });
  
  // Update All button state
  if (!currentFilter.tag) {
    allBtn.classList.add('active');
  } else {
    allBtn.classList.remove('active');
  }
}

// Set tag filter
function setTagFilter(tag) {
  currentFilter.tag = tag;
  
  // Update UI
  document.querySelectorAll('.tag-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tag === tag);
  });
  
  loadNotes();
}

// Set search filter
function setSearchFilter(search) {
  currentFilter.search = search;
  loadNotes();
}

// Setup event listeners
function setupEventListeners() {
  // Add note
  addNoteBtn.addEventListener('click', createNote);
  
  // Enter key in textarea (Ctrl+Enter or Cmd+Enter)
  noteInput.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      createNote();
    }
  });
  
  // Search
  let searchTimeout;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      setSearchFilter(e.target.value);
    }, 300);
  });
  
  // All button
  document.querySelector('[data-tag=""]').addEventListener('click', () => {
    setTagFilter('');
  });
}

// Helper: Escape HTML
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Helper: Format date
function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
  });
}

// Helper: Show error
function showError(message) {
  alert(message); // Simple alert for now, could be a toast notification
}

// Start the app
init();