import pickle
from flask import Flask, request, jsonify, render_template

# Load your Random Forest model
model = pickle.load(open("rf_model.pkl", "rb"))

app = Flask(__name__, template_folder="templates", static_folder="static")


# ---------- UI Route ----------
@app.route("/")
def home():
    return render_template("index.html")


# ---------- API Route ----------
@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    # Extract features in correct order
    try:
        features = [
            float(data["Density"]),
            float(data["Age"]),
            float(data["Weight"]),
            float(data["Height"]),
            float(data["Neck"]),
            float(data["Chest"]),
            float(data["Abdomen"]),
            float(data["Hip"]),
            float(data["Thigh"]),
            float(data["Knee"]),
            float(data["Ankle"]),
            float(data["Biceps"]),
            float(data["Forearm"]),
            float(data["Wrist"])
        ]
    except Exception as e:
        return jsonify({"error": "Invalid input format or missing fields.", "details": str(e)}), 400

    try:
        prediction = model.predict([features])[0]
        return jsonify({"predicted_body_fat": round(float(prediction), 2)})
    except Exception as e:
        return jsonify({"error": "Prediction failed", "details": str(e)}), 500


# Run the app
if __name__ == "__main__":
    app.run(debug=True)
