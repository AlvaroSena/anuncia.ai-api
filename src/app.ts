import express from "express";

const app = express();

app.get("/", (request, response) => response.send("hello, dm"));

app.listen(8080, () => {
  console.log("Server is running");
});
