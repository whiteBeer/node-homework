const express = require("express");
const errorHandler = require("./middleware/error-handler");
const notFound = require("./middleware/not-found");

const appShutdownHandler = require("./util/app-shutdown-handler");
const { storedUsers, setLoggedOnUser } = require("./util/memoryStore");

const userRouter = require("./routes/user");

const app = express();

app.use(express.json({ limit: "1kb" }));

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use("/user", userRouter);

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

appShutdownHandler();