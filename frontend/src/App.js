import React, { useState, useEffect } from 'react';
import './App.css';
import { notesAPI } from './services/api';
import NoteEditor from './components/NoteEditor';
import NotesList from './components/NotesList';
import SearchBar from './components/SearchBar';
import TagFilter from './components/TagFilter';

const App = () => {
  const [notes, setNotes] = useState([]);
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [showEditor, setShowEditor] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [currentView, setCurrentView] = useState('all');
  const [allTags, setAllTags] = useState([]);

  // Load notes on component mount
  useEffect(() => {
    loadNotes();
  }, []);

  // Update filtered notes when filters change
  useEffect(() => {
    filterNotes();
  }, [notes, searchTerm, selectedTag, currentView]);

  // Extract all unique tags
  useEffect(() => {
    const tags = [...new Set(notes.flatMap(note => note.tags || []))];
    setAllTags(tags.filter(tag => tag));
  }, [notes]);

  const loadNotes = async () => {
    try {
      const response = await notesAPI.getNotes();
      setNotes(response.data);
    } catch (error) {
      console.error('Error loading notes:', error);
    }
  };

  const filterNotes = () => {
    let filtered = notes;

    // Filter by view
    if (currentView === 'pinned') {
      filtered = filtered.filter(note => note.isPinned && !note.isArchived);
    } else if (currentView === 'archived') {
      filtered = filtered.filter(note => note.isArchived);
    } else {
      filtered = filtered.filter(note => !note.isArchived);
    }

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(note =>
        note.title.toLowerCase().includes(term) ||
        note.content.toLowerCase().includes(term)
      );
    }

    // Filter by tag
    if (selectedTag) {
      filtered = filtered.filter(note =>
        note.tags && note.tags.includes(selectedTag)
      );
    }

    setFilteredNotes(filtered);
  };

  const handleCreateNote = () => {
    setEditingNote(null);
    setShowEditor(true);
  };

  const handleSaveNote = async (noteData) => {
    try {
      if (editingNote) {
        await notesAPI.updateNote(editingNote._id, noteData);
      } else {
        await notesAPI.createNote(noteData);
      }

      setShowEditor(false);
      setEditingNote(null);
      loadNotes();
    } catch (error) {
      console.error('Error saving note:', error);
    }
  };

  const handleEditNote = (note) => {
    setEditingNote(note);
    setShowEditor(true);
  };

  const handleDeleteNote = async (noteId) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await notesAPI.deleteNote(noteId);
        loadNotes();
      } catch (error) {
        console.error('Error deleting note:', error);
      }
    }
  };

  const handleTogglePin = async (noteId) => {
    try {
      await notesAPI.togglePin(noteId);
      loadNotes();
    } catch (error) {
      console.error('Error toggling pin:', error);
    }
  };

  const handleToggleArchive = async (noteId) => {
    try {
      await notesAPI.toggleArchive(noteId);
      loadNotes();
    } catch (error) {
      console.error('Error toggling archive:', error);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
  };

  const handleTagSelect = (tag) => {
    setSelectedTag(tag);
  };

  const handleCancelEdit = () => {
    setShowEditor(false);
    setEditingNote(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 My Notes</h1>
        <button onClick={handleCreateNote} className="new-note-btn">
          + New Note
        </button>
      </header>

      <main className="app-main">
        {showEditor ? (
          <NoteEditor
            note={editingNote}
            onSave={handleSaveNote}
            onCancel={handleCancelEdit}
          />
        ) : (
          <>
            <div className="filters-section">
              <SearchBar
                onSearch={handleSearch}
                onViewChange={handleViewChange}
                currentView={currentView}
              />
              <TagFilter
                tags={allTags}
                selectedTag={selectedTag}
                onTagSelect={handleTagSelect}
              />
            </div>

            <NotesList
              notes={filteredNotes}
              onEdit={handleEditNote}
              onDelete={handleDeleteNote}
              onPin={handleTogglePin}
              onArchive={handleToggleArchive}
            />
          </>
        )}
      </main>
    </div>
  );
};

export default App;