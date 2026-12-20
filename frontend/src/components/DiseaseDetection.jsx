import "./DiseaseDetection.css";
import { useState } from "react";
import { predictDisease } from "../services/diseaseService";

function DiseaseDetection() {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        setImage(file);
        setPreview(URL.createObjectURL(file));
        setResult(null);
        setError("");
    };

    const handlePredict = async () => {
        if (!image) {
            setError("Please upload a plant image.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const data = await predictDisease(image);

            setResult(data.prediction.predictions);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="disease-detection">
            <h2>Plant Disease Detection</h2>

            <p>
                Upload a plant leaf image to detect possible diseases.
            </p>

            <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
            />

            {preview && (
                <img
                    src={preview}
                    alt="Plant preview"
                    className="plant-preview"
                />
            )}

            <button
                onClick={handlePredict}
                disabled={loading || !image}
            >
                {loading ? "Analyzing..." : "Predict Disease"}
            </button>

            {error && <p className="error">{error}</p>}

            {result && (
                <div className="prediction-results">
                    <h3>Prediction Results</h3>

                    {result.map((item, index) => (
                        <div key={index} className="prediction-item">
                            <h4>
                                {index + 1}. {item.label.replaceAll("_", " ")}
                            </h4>

                            <p>
                                Confidence: {(item.score * 100).toFixed(2)}%
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default DiseaseDetection;