const Blog = require("../models/Blog");
const cloudinary = require("../config/cloudinary");

exports.createBlog = async (req, res) => {
  try {
    const { title, body } = req.body;
    if (!title || !body) {
      return res.status(400).json({ message: "Title and body are required." });
    }
    if (!req.file) {
      return res.status(400).json({ message: "Blog image file is required." });
    }

    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: "blog_images", resource_type: "image" },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );

      uploadStream.end(req.file.buffer);
    });

    const blog = await Blog.create({
      title,
      body,
      imageUrl: uploadResult.secure_url,
      imagePublicId: uploadResult.public_id,
      author: req.user.id,
    });

    res.status(201).json({ message: "Blog created", blog });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().populate("author", "name email").sort({ createdAt: -1 });
    res.json({ blogs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("author", "name email");
    if (!blog) return res.status(404).json({ message: "Blog not found." });
    res.json({ blog });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
