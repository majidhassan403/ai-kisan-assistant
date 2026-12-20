# Real-world evaluation (final split)

- Images: 25 across 25 classes
- Rejected by quality gate (retake photo): 0
- Reached the model: 25
- Model top-1 on images that reached it: 4/25 = 16.0% (95% CI 6.4% to 34.7%)
- Model top-3 on images that reached it: 8/25 = 32.0%
- Answered confidently (status ok): 9; of those correct: 4 = 44.4%
- 'Not sure' answers: 16
- **End-to-end pass rate (correct and confident, out of all images): 4/25 = 16.0% (95% CI 6.4% to 34.7%)**
- Target 50.0%: result is below the target (point estimate).

## Per class (images that reached the model)

| Class | Images | Correct |
|---|---|---|
| Apple___Apple_scab | 1 | 0 |
| Apple___healthy | 1 | 0 |
| Blueberry___healthy | 1 | 0 |
| Cherry_(including_sour)___healthy | 1 | 0 |
| Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot | 1 | 1 |
| Corn_(maize)___Common_rust_ | 1 | 0 |
| Corn_(maize)___Northern_Leaf_Blight | 1 | 0 |
| Grape___Black_rot | 1 | 1 |
| Grape___healthy | 1 | 0 |
| Peach___healthy | 1 | 0 |
| Pepper,_bell___Bacterial_spot | 1 | 1 |
| Pepper,_bell___healthy | 1 | 0 |
| Potato___Early_blight | 1 | 0 |
| Raspberry___healthy | 1 | 0 |
| Soybean___healthy | 1 | 0 |
| Squash___Powdery_mildew | 1 | 0 |
| Strawberry___healthy | 1 | 0 |
| Tomato___Bacterial_spot | 1 | 0 |
| Tomato___Early_blight | 1 | 0 |
| Tomato___Late_blight | 1 | 1 |
| Tomato___Leaf_Mold | 1 | 0 |
| Tomato___Septoria_leaf_spot | 1 | 0 |
| Tomato___Tomato_Yellow_Leaf_Curl_Virus | 1 | 0 |
| Tomato___Tomato_mosaic_virus | 1 | 0 |
| Tomato___healthy | 1 | 0 |

## Most common mistakes

| True | Predicted | Count |
|---|---|---|
| `Apple___Apple_scab` | `Tomato___healthy` | 1 |
| `Apple___healthy` | `Tomato___Late_blight` | 1 |
| `Pepper,_bell___healthy` | `Tomato___healthy` | 1 |
| `Blueberry___healthy` | `Strawberry___Leaf_scorch` | 1 |
| `Cherry_(including_sour)___healthy` | `Squash___Powdery_mildew` | 1 |
| `Corn_(maize)___Northern_Leaf_Blight` | `Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot` | 1 |
| `Corn_(maize)___Common_rust_` | `Tomato___Early_blight` | 1 |
| `Peach___healthy` | `Blueberry___healthy` | 1 |
