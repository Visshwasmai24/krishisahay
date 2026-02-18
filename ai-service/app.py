from flask import Flask, request, jsonify
import tensorflow as tf
import numpy as np
from PIL import Image

app = Flask(__name__)

model = tf.keras.models.load_model("plant_disease_model.h5")

IMG_SIZE = 128

# IMPORTANT: get class names from model folder dynamically
class_names = os.listdir("dataset")

@app.route("/predict", methods=["POST"])
def predict():

    try:
        file = request.files["image"]

        img = Image.open(file)
        img = img.convert("RGB")
        img = img.resize((IMG_SIZE, IMG_SIZE))

        img_array = np.array(img) / 255.0
        img_array = np.expand_dims(img_array, axis=0)

        predictions = model.predict(img_array)
        confidence = float(np.max(predictions)) * 100
        predicted_class = class_names[np.argmax(predictions)]

        return jsonify({
            "prediction": predicted_class,
            "confidence": round(confidence, 2)
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        })