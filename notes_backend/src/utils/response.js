const THEME = {
  name: 'Ocean Professional',
  primary: '#2563EB',
  secondary: '#F59E0B',
  error: '#EF4444',
  text: '#111827',
  surface: '#ffffff',
  background: '#f9fafb',
};

/**
 * Formats an error into a consistent JSON payload with Ocean Professional theme hints.
 * This is useful if any human-facing output is rendered (e.g., docs UI badges).
 * The API itself just returns the structured JSON.
 *
 * @param {Error} err
 * @param {number} status
 * @param {string} path
 * @returns {{status:string, error:{message:string, details?:any}, theme:object, path:string, timestamp:string}}
 */
function formatError(err, status = 500, path = '') {
  return {
    status: 'error',
    error: {
      message: err && err.message ? err.message : 'Unexpected error',
      details: err && err.details ? err.details : undefined,
    },
    theme: {
      applicationTheme: THEME.name,
      colors: {
        primary: THEME.primary,
        secondary: THEME.secondary,
        error: THEME.error,
        text: THEME.text,
        background: THEME.background,
        surface: THEME.surface,
      },
    },
    path,
    timestamp: new Date().toISOString(),
  };
}

module.exports = {
  THEME,
  formatError,
};
