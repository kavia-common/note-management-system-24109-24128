const path = require('path');
const fs = require('fs');

/**
 * NotesService provides CRUD operations on notes with simple JSON-file-based storage.
 * The storage is intentionally simple for demo purposes and not intended for production scale.
 */
class NotesService {
  constructor() {
    // JSON file for persistent local storage under project data directory
    this.dataDir = path.join(__dirname, '..', '..', 'data');
    this.dataFile = path.join(this.dataDir, 'notes.json');

    // Ensure data directory exists
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }

    // Initialize file if missing
    if (!fs.existsSync(this.dataFile)) {
      fs.writeFileSync(this.dataFile, JSON.stringify({ notes: [] }, null, 2));
    }
  }

  // INTERNAL: read all notes from storage
  readAll() {
    const raw = fs.readFileSync(this.dataFile, 'utf-8');
    const data = JSON.parse(raw || '{"notes": []}');
    return data.notes || [];
  }

  // INTERNAL: write all notes to storage
  writeAll(notes) {
    const payload = { notes };
    fs.writeFileSync(this.dataFile, JSON.stringify(payload, null, 2));
  }

  // PUBLIC_INTERFACE
  /**
   * Create a new note.
   * @param {{title: string, content: string, tags?: string[]}} payload
   * @returns {{id: string, title: string, content: string, tags: string[], createdAt: string, updatedAt: string}}
   */
  create(payload) {
    if (!payload || typeof payload.title !== 'string' || typeof payload.content !== 'string') {
      const err = new Error('Invalid body: "title" and "content" are required strings.');
      err.status = 400;
      throw err;
    }
    const now = new Date().toISOString();
    const note = {
      id: this._generateId(),
      title: payload.title.trim(),
      content: payload.content,
      tags: Array.isArray(payload.tags) ? payload.tags : [],
      createdAt: now,
      updatedAt: now,
    };
    const notes = this.readAll();
    notes.push(note);
    this.writeAll(notes);
    return note;
  }

  // PUBLIC_INTERFACE
  /**
   * List notes with optional basic search and tag filter.
   * @param {{q?: string, tag?: string}} query
   * @returns {Array}
   */
  list(query = {}) {
    const notes = this.readAll();
    const { q, tag } = query;
    let filtered = notes;
    if (q && typeof q === 'string') {
      const lc = q.toLowerCase();
      filtered = filtered.filter(
        (n) => n.title.toLowerCase().includes(lc) || n.content.toLowerCase().includes(lc)
      );
    }
    if (tag && typeof tag === 'string') {
      filtered = filtered.filter((n) => Array.isArray(n.tags) && n.tags.includes(tag));
    }
    return filtered;
  }

  // PUBLIC_INTERFACE
  /**
   * Get a single note by id.
   * @param {string} id
   * @returns {object}
   */
  get(id) {
    const notes = this.readAll();
    const note = notes.find((n) => n.id === id);
    if (!note) {
      const err = new Error('Note not found');
      err.status = 404;
      throw err;
    }
    return note;
  }

  // PUBLIC_INTERFACE
  /**
   * Update a note by id (partial update).
   * @param {string} id
   * @param {{title?: string, content?: string, tags?: string[]}} payload
   * @returns {object}
   */
  update(id, payload) {
    const notes = this.readAll();
    const idx = notes.findIndex((n) => n.id === id);
    if (idx === -1) {
      const err = new Error('Note not found');
      err.status = 404;
      throw err;
    }
    const current = notes[idx];
    const updated = { ...current };

    if (payload.title !== undefined) {
      if (typeof payload.title !== 'string') {
        const err = new Error('Invalid "title": must be a string.');
        err.status = 400;
        throw err;
      }
      updated.title = payload.title.trim();
    }
    if (payload.content !== undefined) {
      if (typeof payload.content !== 'string') {
        const err = new Error('Invalid "content": must be a string.');
        err.status = 400;
        throw err;
      }
      updated.content = payload.content;
    }
    if (payload.tags !== undefined) {
      if (!Array.isArray(payload.tags) || !payload.tags.every((t) => typeof t === 'string')) {
        const err = new Error('Invalid "tags": must be an array of strings.');
        err.status = 400;
        throw err;
      }
      updated.tags = payload.tags;
    }
    updated.updatedAt = new Date().toISOString();

    notes[idx] = updated;
    this.writeAll(notes);
    return updated;
  }

  // PUBLIC_INTERFACE
  /**
   * Delete a note by id.
   * @param {string} id
   * @returns {{deleted: boolean}}
   */
  delete(id) {
    const notes = this.readAll();
    const idx = notes.findIndex((n) => n.id === id);
    if (idx === -1) {
      const err = new Error('Note not found');
      err.status = 404;
      throw err;
    }
    notes.splice(idx, 1);
    this.writeAll(notes);
    return { deleted: true };
  }

  _generateId() {
    // Simple unique id: timestamp + random segment
    return (
      Date.now().toString(36) +
      Math.random().toString(36).substring(2, 8)
    );
  }
}

module.exports = new NotesService();
