import express from 'express';
import {
    getAllNotes,
    createNote,
    updateNote,
    deleteNote,
    togglePin,
    toggleArchive
} from '../controllers/noteController.js';

const router = express.Router();

// GET /api/notes - Get all notes with optional filters
router.get('/', getAllNotes);

// POST /api/notes - Create new note
router.post('/', createNote);

// PUT /api/notes/:id - Update note
router.put('/:id', updateNote);

// DELETE /api/notes/:id - Delete note
router.delete('/:id', deleteNote);

// PATCH /api/notes/:id/pin - Toggle pin status
router.patch('/:id/pin', togglePin);

// PATCH /api/notes/:id/archive - Toggle archive status
router.patch('/:id/archive', toggleArchive);

export default router;