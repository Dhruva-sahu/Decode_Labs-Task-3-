# AI Image Generation Studio

A Flask-powered web studio that turns text prompts into AI-generated images. Users can select a model and image resolution, preview the result, clear the workspace, and download the generated image.

## Features

- Generates images from natural-language prompts
- Supports FLUX and Turbo model options
- Offers 512×512, 768×768, and 1024×1024 output resolutions
- Shows generation progress and errors in the browser
- Previews generated images and provides a download link
- Saves generated files locally in the `generated/` folder

## Tech stack

- Python
- Flask
- Pollinations AI image endpoint
- HTML, CSS, and JavaScript

## Getting started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd <repository-directory>
```

### 2. Create and activate a virtual environment

```bash
python -m venv .venv
.venv\Scripts\activate
```

On macOS or Linux:

```bash
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the app

```bash
python app.py
```

Open `http://127.0.0.1:5000` in your browser.

## How it works

The browser sends the prompt, selected resolution, and model to the Flask `/generate` endpoint. The server requests an image from Pollinations AI, saves the returned image in `generated/`, and returns a URL for preview and download.

## Project structure

```text
├── app.py           # Flask routes and image-serving endpoint
├── generator.py     # Pollinations AI request and local image saving
├── generated/       # Generated output images (ignored by Git)
├── templates/       # HTML interface
├── static/          # CSS and JavaScript assets
└── requirements.txt # Python dependencies
```

## Notes

Image generation requires an internet connection because requests are sent to Pollinations AI. Generated images are stored locally and are excluded from version control by `.gitignore`.

## License

This project is intended for educational and portfolio use.
