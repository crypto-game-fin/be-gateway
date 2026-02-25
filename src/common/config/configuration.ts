export default () => ({
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    methods: process.env.CORS_METHODS || 'GET,HEAD,PUT,PATCH,POST,DELETE',
    preflightContinue: process.env.CORS_PREFLIGHT_CONTINUE || false,
    optionsSuccessStatus: process.env.CORS_OPTIONS_SUCCESS_STATUS || 204,
  },

  auth: {
    accessTokenSecret: 'hello dad yo baby oh yeah hehe',
    refreshTokenSecret: 'hello mom yo madam oh yiha hoho',
  },

  port: parseInt(process.env.APP_PORT, 10) || 3000,

  database: {
    name: process.env.DB_NAME || 'gateway',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    user: process.env.DB_USER || 'crypto-gambling-user',
    pass: process.env.DB_PASS || 'crypto-gambling-pass',
  },

  httpTimeout: process.env.HTTP_TIMEOUT || 5000,
  httpMaxRedirects: process.env.HTTP_MAX_REDIRECTS || 5,

  redis: {
    keyNameBase: process.env.REDIS_KEY_NAME_BASE || 'gateway-service',
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT) || 6379,
    password: process.env.REDIS_PASSWORD || 'redis-pass',
  },

  rmq: {
    maintainPeriodInMin: parseInt(process.env.RMQ_MAINTAIN_PERIOD) || 10,
    expiration: process.env.RMQ_MESSAGE_EXPIRATION || 10,
    host: process.env.RMQ_HOST || 'localhost',
    port: parseInt(process.env.RMQ_PORT, 10) || 5672,
    user: process.env.RMQ_USER || 'rmq-user',
    password: process.env.RMQ_PASSWORD || 'rmq-pass',
  },

  google: {
    oauth_google_id: process.env.OAUTH_GOOGLE_ID || '',
    oauth_google_secret: process.env.OAUTH_GOOGLE_SECRET || '',
    callbackURL: process.env.DOMAIN
      ? `https://${process.env.DOMAIN}/auth/google/callback`
      : `http://localhost:${process.env.APP_PORT}/auth/google/callback`,
  },

  users: {
    hostname: process.env.USERS_HOSTNAME || 'localhost',
    port: parseInt(process.env.USERS_APP_PORT) || 3001,
  },

  payments: {
    mainnet: {
      hostname: process.env.PAYMENTS_MAINNET_HOSTNAME || 'localhost',
      port: parseInt(process.env.PAYMENTS_MAINNET_APP_PORT) || 3002,
    },
    testnet: {
      hostname: process.env.PAYMENTS_TESTNET_HOSTNAME || 'localhost',
      port: parseInt(process.env.PAYMENTS_TESTNET_APP_PORT) || 3003,
    },
    mainnetAutoDeposit: {
      hostname:
        process.env.PAYMENTS_MAINNET_AUTO_DEPOSIT_HOSTNAME || 'localhost',
      port:
        parseInt(process.env.PAYMENTS_MAINNET_AUTO_DEPOSIT_APP_PORT) || 4002,
    },
    testnetAutoDeposit: {
      hostname:
        process.env.PAYMENTS_TESTNET_AUTO_DEPOSIT_HOSTNAME || 'localhost',
      port:
        parseInt(process.env.PAYMENTS_TESTNET_AUTO_DEPOSIT_APP_PORT) || 4003,
    },
  },

  credits: {
    hostname: process.env.CREDITS_HOSTNAME || 'localhost',
    port: parseInt(process.env.CREDITS_APP_PORT) || 3004,
  },

  lotto: {
    hostname: process.env.LOTTO_HOSTNAME || 'localhost',
    port: parseInt(process.env.LOTTO_APP_PORT) || 3005,
  },

  under_over: {
    hostname: process.env.UNDER_OVER_HOSTNAME || 'localhost',
    port: parseInt(process.env.UNDER_OVER_APP_PORT) || 3006,
  },

  even_odd: {
    hostname: process.env.EVEN_ODD_HOSTNAME || 'localhost',
    port: parseInt(process.env.EVEN_ODD_APP_PORT) || 3007,
  },

  feDomain: process.env.FE_DOMAIN || 'localhost:5173',
});
