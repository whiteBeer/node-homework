const express = require('express');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const dogsRouter = require('./routes/dogs');
const {StatusCodes} = require("http-status-codes");

const app = express();

app.use(express.json({ limit: "1kb" }));
app.use(express.static('public'))

// Your middleware here
app.use((req, res, next) => {
  const requestID = uuidv4();
  const timestamp = new Date().getTime();
  const method = req.method;
  const path = req.path;
  res.setHeader("x-request-id", requestID);
  console.log(`[${timestamp}]: ${method} ${path} (${requestID})`)
  next();
});

app.use('/', dogsRouter); // Do not remove this line

app.use((err, req, res, next) => {
  if (err) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .send({
        requestId: res.getHeader('x-request-id'),
        error: "Internal Server Error"
      });
  }
  next();
});

module.exports = app; // Do not remove this line

// Do not remove this line
if (require.main === module) {
	app.listen(3000, () => console.log("Server listening on port 3000"));
}