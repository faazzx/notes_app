import React from 'react';

const NotesList = ({ notes, onEdit, onDelete, onPin, onArchive }) => {
    const stripHtml = (html) => {
        const tmp = document.createElement('DIV');
        tmp.innerHTML = html;
        return tmp.textContent || tmp.innerText || '';
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (notes.length === 0) {
        return (
            <div className="no-notes">
                <p>No notes found. Create your first note!</p>
            </div>
        );
    }

    return (
        <div className="notes-list">
            {notes.map(note => (
                <div
                    key={note._id}
                    className={`note-card ${note.isPinned ? 'pinned' : ''} ${note.isArchived ? 'archived' : ''}`}
                >
                    <div className="note-header">
                        <h3 className="note-title">{note.title}</h3>
                        <div className="note-actions">
                            <button
                                onClick={() => onPin(note._id)}
                                className={`pin-btn ${note.isPinned ? 'active' : ''}`}
                                title={note.isPinned ? 'Unpin' : 'Pin'}
                            >
                                📌
                            </button>
                            <button
                                onClick={() => onArchive(note._id)}
                                className={`archive-btn ${note.isArchived ? 'active' : ''}`}
                                title={note.isArchived ? 'Unarchive' : 'Archive'}
                            >
                                📁
                            </button>
                            <button
                                onClick={() => onEdit(note)}
                                className="edit-btn"
                                title="Edit"
                            >
                                ✏️
                            </button>
                            <button
                                onClick={() => onDelete(note._id)}
                                className="delete-btn"
                                title="Delete"
                            >
                                🗑️
                            </button>
                        </div>
                    </div>

                    <div className="note-content">
                        <p>{stripHtml(note.content).substring(0, 150)}...</p>
                    </div>

                    {note.tags && note.tags.length > 0 && (
                        <div className="note-tags">
                            {note.tags.map(tag => (
                                <span key={tag} className="note-tag">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    <div className="note-meta">
                        <small>Updated: {formatDate(note.updatedAt)}</small>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default NotesList;