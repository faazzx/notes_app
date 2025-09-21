import React, { useState, useEffect } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const NoteEditor = ({ note, onSave, onCancel }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [tags, setTags] = useState('');

    useEffect(() => {
        if (note) {
            setTitle(note.title || '');
            setContent(note.content || '');
            setTags(note.tags ? note.tags.join(', ') : '');
        } else {
            setTitle('');
            setContent('');
            setTags('');
        }
    }, [note]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim() && !content.trim()) return;

        const noteData = {
            title: title.trim() || 'Untitled',
            content: content.trim(),
            tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag)
        };

        onSave(noteData);
    };

    const modules = {
        toolbar: [
            [{ 'header': [1, 2, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            ['link'],
            ['clean']
        ],
    };

    return (
        <div className="note-editor">
            <form onSubmit={handleSubmit}>
                <div className="editor-header">
                    <input
                        type="text"
                        placeholder="Note title..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="title-input"
                        autoFocus
                    />
                    <div className="editor-actions">
                        <button type="submit" className="save-btn">
                            {note ? 'Update' : 'Save'}
                        </button>
                        <button type="button" onClick={onCancel} className="cancel-btn">
                            Cancel
                        </button>
                    </div>
                </div>

                <ReactQuill
                    value={content}
                    onChange={setContent}
                    modules={modules}
                    placeholder="Start writing your note..."
                    className="content-editor"
                />

                <div className="tags-input-container">
                    <input
                        type="text"
                        placeholder="Tags (comma-separated)..."
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        className="tags-input"
                    />
                </div>
            </form>
        </div>
    );
};

export default NoteEditor;