const notesService = require('../services/notes');
const { formatError } = require('../utils/response');

/**
 * NotesController bridges HTTP layer and NotesService.
 */
class NotesController {
  // PUBLIC_INTERFACE
  /**
   * Create a note
   */
  create(req, res, next) {
    try {
      const note = notesService.create(req.body);
      return res.status(201).json(note);
    } catch (err) {
      return next(err);
    }
  }

  // PUBLIC_INTERFACE
  /**
   * List notes with optional filters
   */
  list(req, res, next) {
    try {
      const { q, tag } = req.query;
      const notes = notesService.list({ q, tag });
      return res.status(200).json(notes);
    } catch (err) {
      return next(err);
    }
  }

  // PUBLIC_INTERFACE
  /**
   * Get note by id
   */
  get(req, res, next) {
    try {
      const note = notesService.get(req.params.id);
      return res.status(200).json(note);
    } catch (err) {
      return next(err);
    }
  }

  // PUBLIC_INTERFACE
  /**
   * Update note by id
   */
  update(req, res, next) {
    try {
      const updated = notesService.update(req.params.id, req.body);
      return res.status(200).json(updated);
    } catch (err) {
      return next(err);
    }
  }

  // PUBLIC_INTERFACE
  /**
   * Delete note by id
   */
  delete(req, res, next) {
    try {
      const resp = notesService.delete(req.params.id);
      return res.status(200).json(resp);
    } catch (err) {
      return next(err);
    }
  }
}

module.exports = new NotesController();
