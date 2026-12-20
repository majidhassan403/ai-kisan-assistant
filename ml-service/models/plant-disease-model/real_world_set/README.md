# Real-world test set (50 images)

Labelled field and web photos for testing the plant-disease model outside PlantVillage.

## What it is
- 50 images, 27 classes, sampled at random (seed 42) from **Cropped-PlantDoc** (Singh et al., 2020): https://github.com/pratikkayal/PlantDoc-Dataset
- 1 image per class plus a second image for 23 randomly chosen classes.
- Each image has a PlantVillage label in `labels.csv` (PlantDoc class names are mapped to the 38 PlantVillage class names).
- `split` column: `tune` (25) is for choosing the quality-gate and confidence thresholds. `final` (25) is for the number you report, once.
- `sources.csv` records the original path, class and licence of every image.
- Images are stored in folders named by label: `images/<label>/<file>`. Files larger than 1600 px were downscaled to 1600 px.

## How to use (Colab or local)
```bash
git clone <your-repo> && cd <your-repo>
# copy tools/eval_real_world_set.py into model/ and run from there
python model/eval_real_world_set.py --set_dir real_world_set --split tune  --predictor predict:diagnose
python model/eval_real_world_set.py --set_dir real_world_set --split final --predictor predict:diagnose --threshold 0.5
```
`--predictor` must run the **same chain as the live app** (shared preprocessing, then the classifier) and return the `diagnose`-style dict described at the top of the script. Test the script without a model with `--selftest`.

## Licence and attribution
The PlantDoc repository is licensed CC BY 4.0. The images were collected from the web by the PlantDoc authors, and some carry stock-photo watermarks, so third-party rights may remain with the original owners. Keep the repository private or limited to coursework and reviewers, keep `sources.csv`, and cite:

Singh, D., Jain, N., Jain, P., Kayal, P., Kumawat, S., Batra, N. (2020). PlantDoc: A Dataset for Visual Plant Disease Detection. CoDS-COMAD 2020. https://doi.org/10.1145/3371158.3371196

## Limits to state in your report
- **Small.** With 50 images (25 per split) a pass rate has a wide confidence interval (about +/- 14 points at 50%). Add more images from the same source if you need a firmer number.
- **Cropped-PlantDoc images are already cropped around leaves.** They test the classifier on field-style leaves, not the full phone-photo path (3000x4000 upload, leaf finder, quality gate). Add some of your own full phone photos for an end-to-end check.
- **Label mapping.** A few PlantDoc classes are matched to the closest PlantVillage class (for example "Bell_pepper leaf spot" to "Pepper,_bell___Bacterial_spot"). Some web labels may be noisy. "Tomato two spotted spider mites leaf" was left out because PlantDoc has only 2 images of it.
- **Not the PlantVillage classes.** PlantDoc has no (or, for spider mites, only 2) images for 11 PlantVillage classes, such as orange citrus greening and tomato target spot, so those classes are not tested.
