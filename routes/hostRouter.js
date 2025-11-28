const express = require('express');
const hostRouter = express.Router();

// Middleware to parse form data
hostRouter.use(express.urlencoded({ extended: true }));

// Route to show the Add Home page
hostRouter.get('/add-home', (req, res) => {
  res.sendFile(require('path').join(__dirname, '../views/addHome.html'));
});

// Route to handle form submission and show dynamic success page
hostRouter.post('/submit-home', (req, res) => {
  const home = req.body.homeName;

  // Dynamically send HTML with the user's input
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Home Submitted | Airbnb Clone</title>
      <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">
      <style>
        * { margin:0; padding:0; box-sizing:border-box; font-family:'Roboto',sans-serif; }
        body { min-height:100vh; display:flex; justify-content:center; align-items:center; background:linear-gradient(to right,#f0f2f5,#ffffff); padding:20px; }
        .container { background:#fff; padding:40px 30px; border-radius:15px; box-shadow:0 20px 40px rgba(0,0,0,0.1); text-align:center; width:100%; max-width:450px; animation:fadeIn 1s ease forwards; }
        h2 { font-size:2rem; color:#28a745; margin-bottom:20px; animation:slideDown 0.8s ease forwards; }
        p { color:#555; margin-bottom:30px; font-size:1rem; }
        a { display:inline-block; padding:12px 25px; font-size:1.1rem; font-weight:bold; color:#fff; background-color:#ff5a5f; border-radius:8px; text-decoration:none; transition:all 0.3s ease; }
        a:hover { background-color:#ff7b7f; transform:translateY(-3px); box-shadow:0 8px 20px rgba(255,90,95,0.3); }
        @keyframes fadeIn {0%{opacity:0;}100%{opacity:1;}}
        @keyframes slideDown {0%{opacity:0; transform:translateY(-30px);}100%{opacity:1; transform:translateY(0);}}
        @media(max-width:600px){ h2{font-size:1.5rem;} a{font-size:1rem; padding:10px 20px;} }
      </style>
    </head>
    <body>
      <div class="container">
        <h2>✅ Home Submitted!</h2>
        <p>Your home "<strong>${home}</strong>" has been successfully added to the system.</p>
        <a href="/">Go to Home</a>
      </div>
    </body>
    </html>
  `);
});

module.exports = hostRouter;
