const express = require("express");
const errorHandler = require("./middleware/error-handler");
const notFound = require("./middleware/not-found");
const shutdownHandler = require("./utils/app-shutdown-handler");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.post("/testpost", (req, res) => {
  res.send();
});

app.use(errorHandler);
app.use(notFound);

const port = process.env.PORT || 3000;
try {
  app.listen(port, () =>
    console.log(`Server is listening on port ${port}...`),
  );
} catch (error) {
  console.log(error);
}

shutdownHandler();