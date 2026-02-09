const express = require("express");
const app = express();
const port = 3000;

const routerPosts = require("./routers/posts");

app.use("/posts", routerPosts);

app.listen(port, () => {
  console.log(`sono in ascolto sulla porta ${3000}`);
});
