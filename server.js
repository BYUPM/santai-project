const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const APP_ENV = process.env.APP_ENV || 'development';

const colors = {
  development: '#ff9800',
  staging: '#2196f3',
  production: '#4caf50'
};
const color = colors[APP_ENV] || '#999';

app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: 'Segoe UI', sans-serif; background: #f5f5f5; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; transition: 0.3s; }
    body.dark { background: #1e1e1e; color: #e0e0e0; }
    .badge { background: ${color}; color: white; padding: 10px 20px; border-radius: 20px; font-weight: bold; display: inline-block; margin-bottom: 20px; }
    button { padding: 10px 20px; background: ${color}; border: none; color: white; border-radius: 8px; cursor: pointer; margin-top: 10px; }
  </style>
</head>
<body>
  <div style="text-align:center">
    <div class="badge">${APP_ENV.toUpperCase()} ENVIRONMENT</div>
    <h1>Hello, Vibe Coder! ✌️</h1>
    <p>selamat datang para coder <p>
    <button onclick="document.body.classList.toggle('dark')">Dark Mode 🌙</button>
  </div>
</body>
</html>
  `);
});

app.listen(PORT, () => console.log(`Server jalan di port ${PORT} - mode ${APP_ENV}`));