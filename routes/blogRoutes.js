const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const { createBlog, getBlogs, getBlog } = require("../controllers/blogController");

const router = express.Router();

router.post("/", authMiddleware, upload.single("image"), createBlog);
router.get("/", getBlogs);
router.get("/:id", getBlog);

module.exports = router;
