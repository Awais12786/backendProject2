const express = require('express');
const unKnownRouter = express.Router();

// ✅ Use .use() to catch all unknown routes
unKnownRouter.use((req, res) => {
  res.status(404).sendFile(require('path').join(__dirname, '../views/404.html'));
});

module.exports = unKnownRouter;
