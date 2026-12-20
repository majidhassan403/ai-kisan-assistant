
const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000/api/disease";

export const predictDisease = async (image) => {
    const formData = new FormData();
    formData.append("image", image);

    const response = await fetch(`${API_URL}/predict`, {
        method: "POST",
        body: formData
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Disease detection failed");
    }

    return data;
};
