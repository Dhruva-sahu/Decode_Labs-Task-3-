from flask import send_from_directory
from flask import Flask, render_template, request, jsonify
from generator import generate_image
import os

app = Flask(__name__)

# Folder to save generated images
OUTPUT_FOLDER = "generated"
os.makedirs(OUTPUT_FOLDER, exist_ok=True)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate", methods=["POST"])
def generate():

    data = request.get_json()

    prompt = data.get("prompt", "").strip()
    resolution = data.get("resolution", "1024x1024")
    model = data.get("model", "flux")

    if prompt == "":
        return jsonify({
            "success": False,
            "message": "Please enter a prompt."
        })

    try:
        image_path = generate_image(prompt, resolution, model)

        return jsonify({
            "success": True,
            "image": image_path
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        })
    
@app.route("/generated/<filename>")
def generated_file(filename):
    return send_from_directory("generated", filename)

if __name__ == "__main__":
    app.run(debug=True)