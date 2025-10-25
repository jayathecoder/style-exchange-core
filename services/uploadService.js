const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload"); // the multer config file

router.post("/upload", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }
  res.status(201).json({
    message: "Image uploaded successfully",
    filename: req.file.filename,
    path: `/images/${req.file.filename}`,
  });
});

module.exports = router;
