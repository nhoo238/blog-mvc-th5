const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");

router.get("/", postController.index);

router.get("/create", postController.create);
router.post("/store", postController.store);

router.get("/post/:id", postController.show);

router.get("/edit/:id", postController.edit);
router.post("/update/:id", postController.update);

router.get("/delete/:id", postController.delete);

router.get("/search", postController.search);
router.get("/like/:id", postController.like);

module.exports = router;
