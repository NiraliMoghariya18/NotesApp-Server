const express = require('express');
const { body } = require('express-validator');
const notesController = require('../controllers/notes.controller');
const authMiddleware = require('../middleware/auth.middleware');
const validateRequest = require('../middleware/validate.middleware');

const router = express.Router();

// All note routes are protected
router.use(authMiddleware);

// Validation rules
const noteRules = [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required')
];

const syncRules = [
  body('actions').isArray().withMessage('Actions must be an array')
];

router.post('/', noteRules, validateRequest, notesController.createNote);
router.get('/', notesController.getAllNotes);

// Sync route must come before /:id to avoid "sync" being treated as an id
router.post('/sync', syncRules, validateRequest, notesController.syncNotes);

router.get('/:id', notesController.getNoteById);
router.put('/:id', notesController.updateNote);
router.delete('/:id', notesController.deleteNote);

module.exports = router;
