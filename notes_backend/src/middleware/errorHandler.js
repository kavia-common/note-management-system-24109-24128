const { formatError } = require('../utils/response');

/**
 * Centralized error handler. Converts errors to consistent JSON responses.
 */
function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || 500;
  const payload = formatError(err, status, req.originalUrl || req.url);
  if (status >= 500) {
    // Log stack for server errors
    // eslint-disable-next-line no-console
    console.error(err.stack || err);
  }
  res.status(status).json(payload);
}

module.exports = errorHandler;
