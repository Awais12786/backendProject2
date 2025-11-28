
//external modules
const express = require('express');

const app = express();

//local modules
const userRouter = require('./routes/userRouter');
const hostRouter = require('./routes/hostRouter');
const unknownRouter = require('./routes/unknown');
const port = 3000;

// ✅ Middleware to read form POST data
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
})

app.use('/', userRouter);

app.use("/host",hostRouter);

app.use(unknownRouter);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
