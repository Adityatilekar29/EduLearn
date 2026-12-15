const multer = require("multer");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = multer.memoryStorage();
const multerUpload = multer({ storage });

// Cloudinary वर अपलोड करणारा कस्टम मिडलवेअर
const uploadToCloudinary = async (req, res, next) => {
  if (!req.file) return next();

  try {
    const b64 = Buffer.from(req.file.buffer).toString("base64");
    const dataURI = `data:${req.file.mimetype};base64,${b64}`;

    const result = await cloudinary.uploader.upload(dataURI, {
      folder: "edulearn",
      resource_type: "image",
    });

    // जुन्या कोडसोबत सुसंगत राहण्यासाठी path आणि filename दोन्हीमध्ये URL ठेवला आहे
    req.file.path = result.secure_url;
    req.file.filename = result.secure_url;
    next();
  } catch (error) {
    console.error("Cloudinary upload error:", error);
    return res.status(500).json({ message: "Image upload failed" });
  }
};

// तुमचे जुने routes (upload.single("thumbnail") / upload.single("image")) न बदलता काम करतील
const upload = {
  single: (fieldName) => [multerUpload.single(fieldName), uploadToCloudinary],
};

module.exports = upload;