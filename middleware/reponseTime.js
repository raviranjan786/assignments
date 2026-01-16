const express = require('express');

const app = express();

/**
 * Response Time Middleware
 * Measures how long the server takes to handle a request
 */
function responseTime(req, res, next) {
  const start = process.hrtime();

  res.on('finish', () => {
    const diff = process.hrtime(start);
    const timeInMs = (diff[0] * 1e9 + diff[1]) / 1e6;

    res.setHeader('X-Response-Time', '${timeInMs.toFixed(2)} ms');
  });

  next();
}

// Register middleware (VERY IMPORTANT: before routes)srepon
app.use(responseTime);

// Test API
app.get('/test', async (req, res) => {
  // simulate some processing
  await new Promise(resolve => setTimeout(resolve, 150));

  res.json({
    message: 'API working'
  });
});

// Start server
const PORT =3000;

app.listen(PORT,'127.0.0.1', () => {
  console.log('Serv node reponseTime.js running on http://localhost:3000');
});