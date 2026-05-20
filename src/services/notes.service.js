const db = require('../data/db');
const NoteModel = require('../models/note.model');

class NotesService {
  async createNote(userId, data) {
    const { title, description } = data;
    
    const newNote = new NoteModel({
      title,
      description,
      userId
    });

    db.notes.push(newNote);
    return newNote;
  }

  async getAllNotes(userId, paginationOptions = {}) {
    let userNotes = db.notes.filter(note => note.userId === userId);
    
    // Sort descending by creation date
    userNotes.sort((a, b) => b.createdAt - a.createdAt);

    // Pagination (Bonus)
    const { page, limit } = paginationOptions;
    if (page && limit) {
      const startIndex = (page - 1) * limit;
      const endIndex = page * limit;
      return {
        notes: userNotes.slice(startIndex, endIndex),
        total: userNotes.length,
        page: parseInt(page),
        limit: parseInt(limit)
      };
    }

    return userNotes;
  }

  async getNoteById(userId, noteId) {
    const note = db.notes.find(n => n.id === noteId);
    
    if (!note) {
      const error = new Error('Note not found');
      error.statusCode = 404;
      throw error;
    }

    if (note.userId !== userId) {
      const error = new Error('Forbidden: You do not have access to this note');
      error.statusCode = 403;
      throw error;
    }

    return note;
  }

  async updateNote(userId, noteId, data) {
    const { title, description } = data;
    
    const noteIndex = db.notes.findIndex(n => n.id === noteId);
    
    if (noteIndex === -1) {
      const error = new Error('Note not found');
      error.statusCode = 404;
      throw error;
    }

    if (db.notes[noteIndex].userId !== userId) {
      const error = new Error('Forbidden: You do not have access to this update');
      error.statusCode = 403;
      throw error;
    }

    const updatedNote = {
      ...db.notes[noteIndex],
      ...(title !== undefined && { title }),
      ...(description !== undefined && { description }),
      updatedAt: Date.now()
    };

    db.notes[noteIndex] = updatedNote;
    return updatedNote;
  }

  async deleteNote(userId, noteId) {
    const noteIndex = db.notes.findIndex(n => n.id === noteId);
    
    if (noteIndex === -1) {
      const error = new Error('Note not found');
      error.statusCode = 404;
      throw error;
    }

    if (db.notes[noteIndex].userId !== userId) {
      const error = new Error('Forbidden: You do not have access to delete this note');
      error.statusCode = 403;
      throw error;
    }

    db.notes.splice(noteIndex, 1);
    return { success: true };
  }

  async syncNotes(userId, actions) {
    const results = [];

    for (const action of actions) {
      const { type, data, id } = action;
      
      try {
        let result;
        if (type === 'CREATE') {
          const newNote = new NoteModel({
            title: data.title,
            description: data.description,
            userId
          });
          // Note: In a real app we might allow syncing the offline ID
          if (data.id) newNote.id = data.id;
          
          db.notes.push(newNote);
          result = { actionType: type, status: 'success', noteId: newNote.id };
        } 
        else if (type === 'UPDATE') {
          await this.updateNote(userId, data.id || id, data);
          result = { actionType: type, status: 'success', noteId: data.id || id };
        } 
        else if (type === 'DELETE') {
          await this.deleteNote(userId, id);
          result = { actionType: type, status: 'success', noteId: id };
        } 
        else {
          throw new Error('Unknown action type');
        }
        results.push(result);
      } catch (error) {
        results.push({ 
          actionType: type, 
          status: 'failure', 
          noteId: data?.id || id || null, 
          error: error.message 
        });
      }
    }

    return results;
  }
}

module.exports = new NotesService();
