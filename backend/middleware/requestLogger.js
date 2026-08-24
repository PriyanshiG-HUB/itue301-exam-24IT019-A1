const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const path = req.originalUrl || req.url;
  console.log(`[${req.method}] ${path} [${timestamp}]`);
  next();
};

module.exports = requestLogger;
