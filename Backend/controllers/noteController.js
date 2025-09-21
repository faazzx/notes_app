import Note from '../models/Note.js';

export const getAllNotes = async (req, res) => {
    try {
        const { search, tag, archived, pinned } = req.query;
        let query = {};

        if (archived !== undefined) query.isArchived = archived === 'true';
        if (pinned !== undefined) query.isPinned = pinned === 'true';
        if (tag) query.tags = { $in: [tag] };

        let notes;
        if (search) {
            notes = await Note.find({
                ...query,
                $text: { $search: search }
            }).sort({ isPinned: -1, updatedAt: -1 });
        } else {
            notes = await Note.find(query).sort({ isPinned: -1, updatedAt: -1 });
        }

        res.json(notes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createNote = async (req, res) => {
    try {
        const { title, content, tags } = req.body;
        const note = new Note({
            title: title || 'Untitled',
            content: content || '',
            tags: tags || []
        });

        const savedNote = await note.save();
        res.status(201).json(savedNote);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const updateNote = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const note = await Note.findByIdAndUpdate(id, updates, { new: true });
        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        res.json(note);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;
        const note = await Note.findByIdAndDelete(id);

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        res.json({ message: 'Note deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const togglePin = async (req, res) => {
    try {
        const { id } = req.params;
        const note = await Note.findById(id);

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        note.isPinned = !note.isPinned;
        await note.save();

        res.json(note);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const toggleArchive = async (req, res) => {
    try {
        const { id } = req.params;
        const note = await Note.findById(id);

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        note.isArchived = !note.isArchived;
        await note.save();

        res.json(note);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};