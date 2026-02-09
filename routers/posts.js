const express = require("express");

const router = express.Router();

const posts = require("../data/postsList");

//index
router.get("/", function (req, res) {
  res.json({
    pages: 1,
    numero_post: posts.length,
    posts: posts,
  });
});

//show
router.get("/:id", function (req, res) {
  res.send("legge solo il post:  " + req.params.id);
});

//store
router.post("/", function (req, res) {
  res.send("vado a creare un nuovo post");
});

//update
router.put("/:id", function (req, res) {
  res.send("vado a modificare interamente il post:  " + req.params.id);
});
//modify
router.patch("/:id", function (req, res) {
  res.send("vado a modificare parte del post:  " + req.params.id);
});
//destroy
router.delete("/:id", function (req, res) {
  res.send("vado a eliminare il post:  " + req.params.id);
});

module.exports = router;
