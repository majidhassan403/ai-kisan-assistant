const axios = require("axios");
const FormData = require("form-data");

const detectDisease = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a plant image."
            });
        }

        const formData = new FormData();

        formData.append("file", req.file.buffer, {
            filename: req.file.originalname,
            contentType: req.file.mimetype
        });

        const response = await axios.post(
            `${process.env.ML_SERVICE_URL}/api/disease/predict`,
            formData,
            {
                headers: formData.getHeaders(),
                timeout: 120000
            }
        );

        return res.status(200).json({
            success: true,
            prediction: response.data
        });

    } catch (error) {
        console.error("Disease Detection Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Disease detection failed. Please try again."
        });
    }
};

module.exports = { detectDisease };