import os
import uuid
import requests
from urllib.parse import quote


def generate_image(prompt, resolution, model):
    """
    Generate an image using Pollinations AI
    """

    width, height = resolution.split("x")

    encoded_prompt = quote(prompt)

    image_url = (
        f"https://image.pollinations.ai/prompt/{encoded_prompt}"
        f"?width={width}"
        f"&height={height}"
        f"&model={model}"
        f"&nologo=true"
    )

    response = requests.get(image_url, timeout=300)

    if response.status_code != 200:
        raise Exception("Failed to generate image.")

    filename = f"{uuid.uuid4().hex}.png"

    filepath = os.path.join("generated", filename)

    with open(filepath, "wb") as f:
        f.write(response.content)
    return f"/generated/{filename}"