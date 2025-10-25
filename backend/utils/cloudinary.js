const cloudinary = require("cloudinary").v2

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

// Upload video to Cloudinary
async function uploadVideo(filePath, options = {}) {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      resource_type: "video",
      folder: "neo-mind/videos",
      quality: "auto",
      fetch_format: "auto",
      ...options,
    })

    return {
      url: result.secure_url,
      publicId: result.public_id,
      duration: result.duration,
      size: result.bytes,
    }
  } catch (error) {
    console.error("Error uploading video to Cloudinary:", error)
    throw error
  }
}

// Upload image to Cloudinary
async function uploadImage(filePath, options = {}) {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: "neo-mind/images",
      quality: "auto",
      fetch_format: "auto",
      ...options,
    })

    return {
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
    }
  } catch (error) {
    console.error("Error uploading image to Cloudinary:", error)
    throw error
  }
}

// Delete file from Cloudinary
async function deleteFile(publicId, resourceType = "image") {
  try {
    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
    })

    return result
  } catch (error) {
    console.error("Error deleting file from Cloudinary:", error)
    throw error
  }
}

// Generate optimized video URL
function getOptimizedVideoUrl(publicId, options = {}) {
  return cloudinary.url(publicId, {
    resource_type: "video",
    quality: "auto",
    fetch_format: "auto",
    ...options,
  })
}

// Generate optimized image URL
function getOptimizedImageUrl(publicId, options = {}) {
  return cloudinary.url(publicId, {
    quality: "auto",
    fetch_format: "auto",
    ...options,
  })
}

module.exports = {
  uploadVideo,
  uploadImage,
  deleteFile,
  getOptimizedVideoUrl,
  getOptimizedImageUrl,
}
