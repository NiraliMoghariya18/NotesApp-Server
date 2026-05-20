const { v4: uuidv4 } = require('uuid');

class NoteModel {
  constructor({ title, description, userId }) {
    this.id = uuidv4();
    this.title = title;
    this.description = description;
    this.userId = userId;
    this.createdAt = Date.now();
    this.updatedAt = Date.now();
  }
}

module.exports = NoteModel;
