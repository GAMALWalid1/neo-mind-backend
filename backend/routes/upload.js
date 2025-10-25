const express = require("express")
const multer = require("multer")
const path = require("path")
const { auth, instructorAuth } = require("../middleware/auth")
const { uploadVideo, uploadImage, deleteFile } = require("../utils/cloudinary")

const router = express.Router()

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/")
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname))
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 500 * 1024 * 1024 }, // 500MB
  fileFilter: (req, file, cb) => {
    const allowedMimes = ["video/mp4", "video/quicktime", "image/jpeg", "image/png", "image/webp"]
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error("Invalid file type"))
    }
  },
})

// Upload video
router.post("/video", instructorAuth, upload.single("video"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" })
    }

    const result = await uploadVideo(req.file.path, {
      public_id: `lesson-${Date.now()}`,
    })

    // Delete local file after upload
    const fs = require("fs")
    fs.unlinkSync(req.file.path)

    res.json({
      url: result.url,
      publicId: result.publicId,
      duration: result.duration,
      size: result.size,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Upload image
router.post("/image", auth, upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" })
    }

    const result = await uploadImage(req.file.path, {
      public_id: `image-${Date.now()}`,
      transformation: [{ width: 1200, height: 600, crop: "fill" }],
    })

    // Delete local file after upload
    const fs = require("fs")
    fs.unlinkSync(req.file.path)

    res.json({
      url: result.url,
      publicId: result.publicId,
      width: result.width,
      height: result.height,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Delete file
router.delete("/:publicId", instructorAuth, async (req, res) => {
  try {
    const resourceType = req.query.type || "image"
    await deleteFile(req.params.publicId, resourceType)

    res.json({ message: "File deleted successfully" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
