const express = require("express");
const multer = require("multer");

const {
    detectDisease
} = require("../controllers/diseaseController");

const router = express.Router();

const storage = multer.memoryStorage();

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files are allowed."));
        }
    }
});

router.post("/predict", upload.single("image"), detectDisease);

module.exports = router;