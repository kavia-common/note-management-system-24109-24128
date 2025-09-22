const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Notes API - Ocean Professional',
      version: '1.0.0',
      description: 'Modern, modular Express API for managing notes. Styled with the Ocean Professional theme.',
      contact: {
        name: 'Notes API',
      },
    },
    components: {
      schemas: {
        Note: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'Unique identifier' },
            title: { type: 'string', description: 'Note title' },
            content: { type: 'string', description: 'Note body content' },
            tags: {
              type: 'array',
              items: { type: 'string' },
              description: 'List of tags',
            },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
          required: ['id', 'title', 'content', 'createdAt', 'updatedAt'],
        },
        NoteCreate: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            content: { type: 'string' },
            tags: { type: 'array', items: { type: 'string' } },
          },
          required: ['title', 'content'],
        },
        NoteUpdate: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            content: { type: 'string' },
            tags: { type: 'array', items: { type: 'string' } },
          },
        },
      },
    },
    tags: [
      { name: 'Health', description: 'Service health checks' },
      { name: 'Notes', description: 'CRUD operations for notes' },
    ],
  },
  apis: ['./src/routes/*.js'], // Path to the API docs
};

const swaggerSpec = swaggerJSDoc(options);
module.exports = swaggerSpec;
