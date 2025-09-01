const logger = (req, res, next) => {
    console.log(`[LOG]: ${req.method} ${req.originalUrl} - ${new Date().toISOString()}`);
    next();
  };
  
  module.exports = logger;
  