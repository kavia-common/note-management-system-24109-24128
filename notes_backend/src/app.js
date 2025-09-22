const cors = require('cors');
const express = require('express');
const routes = require('./routes');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('../swagger');
const errorHandler = require('./middleware/errorHandler');
const { THEME } = require('./utils/response');

// Initialize express app
const app = express();

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.set('trust proxy', true);

// Swagger UI with dynamic server and Ocean Professional theme tweaks
app.use('/docs', swaggerUi.serve, (req, res, next) => {
  const host = req.get('host');           // may or may not include port
  let protocol = req.protocol;            // http or https

  const actualPort = req.socket.localPort;
  const hasPort = host.includes(':');

  const needsPort =
    !hasPort &&
    ((protocol === 'http' && actualPort !== 80) ||
     (protocol === 'https' && actualPort !== 443));
  const fullHost = needsPort ? `${host}:${actualPort}` : host;
  protocol = req.secure ? 'https' : protocol;

  const dynamicSpec = {
    ...swaggerSpec,
    servers: [
      {
        url: `${protocol}://${fullHost}`,
      },
    ],
  };

  const swaggerOptions = {
    customCss: `
      .swagger-ui .topbar { background: ${THEME.primary}; }
      .swagger-ui .topbar-wrapper .link span { color: ${THEME.surface}; }
      .swagger-ui .btn.authorize, .swagger-ui .opblock .opblock-summary-method {
        background: ${THEME.secondary} !important; border-color: ${THEME.secondary} !important;
      }
      body { background: ${THEME.background}; color: ${THEME.text}; }
      .swagger-ui .scheme-container { box-shadow: 0 2px 10px rgba(0,0,0,0.06); border-radius: 8px; }
      .swagger-ui .opblock { border-radius: 8px; box-shadow: 0 1px 6px rgba(0,0,0,0.05); }
    `,
    customSiteTitle: 'Notes API • Ocean Professional',
  };

  swaggerUi.setup(dynamicSpec, swaggerOptions)(req, res, next);
});

// Parse JSON request body
app.use(express.json());

// Mount routes
app.use('/', routes);

// Error handling middleware (centralized)
app.use(errorHandler);

module.exports = app;
