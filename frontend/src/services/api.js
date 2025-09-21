import axios from 'axios';

const API_URL = '/api/notes';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const notesAPI = {
    // Get all notes with optional filters
    getNotes: (params = {}) => api.get('/', { params }),

    // Create new note
    createNote: (noteData) => api.post('/', noteData),

    // Update note
    updateNote: (id, noteData) => api.put(`/${id}`, noteData),

    // Delete note
    deleteNote: (id) => api.delete(`/${id}`),

    // Toggle pin status
    togglePin: (id) => api.patch(`/${id}/pin`),

    // Toggle archive status
    toggleArchive: (id) => api.patch(`/${id}/archive`),
};