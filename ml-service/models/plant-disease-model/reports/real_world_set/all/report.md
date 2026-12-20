# Real-world evaluation (all split)

- Images: 50 across 27 classes
- Rejected by quality gate (retake photo): 0
- Reached the model: 50
- Model top-1 on images that reached it: 6/50 = 12.0% (95% CI 5.6% to 23.8%)
- Model top-3 on images that reached it: 12/50 = 24.0%
- Answered confidently (status ok): 33; of those correct: 5 = 15.2%
- 'Not sure' answers: 17
- **End-to-end pass rate (correct and confident, out of all images): 5/50 = 10.0% (95% CI 4.3% to 21.4%)**
- Target 50.0%: result is below the target (point estimate).

## Per class (images that reached the model)

| Class | Images | Correct |
|---|---|---|
| Apple___Apple_scab | 2 | 0 |
| Apple___Cedar_apple_rust | 1 | 0 |
| Apple___healthy | 2 | 1 |
| Blueberry___healthy | 2 | 0 |
| Cherry_(including_sour)___healthy | 2 | 0 |
| Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot | 1 | 1 |
| Corn_(maize)___Common_rust_ | 2 | 0 |
| Corn_(maize)___Northern_Leaf_Blight | 2 | 0 |
| Grape___Black_rot | 2 | 1 |
| Grape___healthy | 2 | 1 |
| Peach___healthy | 2 | 0 |
| Pepper,_bell___Bacterial_spot | 2 | 1 |
| Pepper,_bell___healthy | 2 | 0 |
| Potato___Early_blight | 2 | 0 |
| Potato___Late_blight | 1 | 1 |
| Raspberry___healthy | 2 | 0 |
| Soybean___healthy | 2 | 0 |
| Squash___Powdery_mildew | 2 | 0 |
| Strawberry___healthy | 2 | 0 |
| Tomato___Bacterial_spot | 2 | 0 |
| Tomato___Early_blight | 2 | 0 |
| Tomato___Late_blight | 1 | 0 |
| Tomato___Leaf_Mold | 2 | 0 |
| Tomato___Septoria_leaf_spot | 2 | 0 |
| Tomato___Tomato_Yellow_Leaf_Curl_Virus | 2 | 0 |
| Tomato___Tomato_mosaic_virus | 2 | 0 |
| Tomato___healthy | 2 | 0 |

## Most common mistakes

| True | Predicted | Count |
|---|---|---|
| `Corn_(maize)___Northern_Leaf_Blight` | `Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot` | 2 |
| `Corn_(maize)___Common_rust_` | `Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot` | 2 |
| `Peach___healthy` | `Blueberry___healthy` | 2 |
| `Tomato___Tomato_Yellow_Leaf_Curl_Virus` | `Strawberry___Leaf_scorch` | 2 |
| `Tomato___Leaf_Mold` | `Potato___Early_blight` | 2 |
| `Apple___Apple_scab` | `Pepper,_bell___Bacterial_spot` | 1 |
| `Apple___Apple_scab` | `Tomato___healthy` | 1 |
| `Apple___healthy` | `Grape___Black_rot` | 1 |
