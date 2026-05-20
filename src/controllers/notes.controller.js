const notesService = require('../services/notes.service');
const { successResponse } = require('../utils/response');

class NotesController {
  async createNote(req, res, next) {
    try {
      const userId = req.user.userId;
      console.log('req?.body?.title :>> ', req?.body?.title);
      if (req?.body?.title === '123') {
        throw new Error('Offline dummy fail')
      }
      const note = await notesService.createNote(userId, req.body);
      return successResponse(res, 201, note, 'Note created successfully');
    } catch (error) {
      next(error);
    }
  }

  async getAllNotes(req, res, next) {
    try {
      const userId = req.user.userId;
      const { page, limit } = req.query;
      
      const result = await notesService.getAllNotes(userId, { page, limit });
      return successResponse(res, 200, result, 'Notes fetched successfully');
    } catch (error) {
      next(error);
    }
  }

  async getNoteById(req, res, next) {
    try {
      const userId = req.user.userId;
      const { id } = req.params;
      
      const note = await notesService.getNoteById(userId, id);
      return successResponse(res, 200, note, 'Note fetched successfully');
    } catch (error) {
      next(error);
    }
  }

  async updateNote(req, res, next) {
    try {
      const userId = req.user.userId;
      const { id } = req.params;
      
      const updatedNote = await notesService.updateNote(userId, id, req.body);
      return successResponse(res, 200, updatedNote, 'Note updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async deleteNote(req, res, next) {
    try {
      const userId = req.user.userId;
      const { id } = req.params;
      
      await notesService.deleteNote(userId, id);
      return successResponse(res, 200, null, 'Note deleted successfully');
    } catch (error) {
      next(error);
    }
  }

  async syncNotes(req, res, next) {
    try {
      const userId = req.user.userId;
      const { actions } = req.body;
      
      const syncResult = await notesService.syncNotes(userId, actions);
      return successResponse(res, 200, syncResult, 'Sync completed');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new NotesController();
