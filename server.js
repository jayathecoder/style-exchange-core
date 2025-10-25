const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/images", express.static("images"));


// Storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "images"); // folder where images will be saved
  },
  filename: function (req, file, cb) {
    // Save with original name + timestamp to avoid conflicts
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// File filter to allow only images
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);
  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("Only images are allowed"));
  }
};

const upload = multer({ storage, fileFilter });


// Routes
app.use("/api/products", productRoutes);

// Root endpoint
app.get("/", (req, res) => {
  res.send("🛍️ Style Exchange API is running...");
});

// DB connection
const PORT = process.env.PORT || 3000;
mongoose
  .connect(process.env.MONGO_URI, {
    // ✅ remove deprecated options
  })
  .then(() => {
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err.message));
