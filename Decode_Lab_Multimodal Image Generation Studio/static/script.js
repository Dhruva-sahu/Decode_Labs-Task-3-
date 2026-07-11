document.addEventListener("DOMContentLoaded", () => {

    const prompt = document.getElementById("prompt");
    const model = document.getElementById("model");
    const resolution = document.getElementById("resolution");
    const generateBtn = document.getElementById("generateBtn");
    const clearBtn = document.getElementById("clearBtn");

    const loading = document.getElementById("loading");
    const result = document.getElementById("result");
    const image = document.getElementById("generatedImage");
    const downloadBtn = document.getElementById("downloadBtn");
    const error = document.getElementById("error");

    generateBtn.addEventListener("click", async () => {

        const userPrompt = prompt.value.trim();

        if (userPrompt === "") {
            showError("Please enter a prompt.");
            return;
        }

        loading.classList.remove("hidden");
        result.classList.add("hidden");
        error.classList.add("hidden");

        generateBtn.disabled = true;
        generateBtn.innerText = "Generating...";

        try {

            const response = await fetch("/generate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
    prompt: userPrompt,
    resolution: resolution.value,
    model: model.value
})
            });

            const data = await response.json();

            loading.classList.add("hidden");

            generateBtn.disabled = false;
            generateBtn.innerText = "Generate Image";

            if (data.success) {
                document.getElementById("promptText").innerText = userPrompt;

                image.src = data.image + "?t=" + new Date().getTime();

                downloadBtn.href = data.image;

                result.classList.remove("hidden");

            } else {

                showError(data.message);

            }

        } catch (err) {

            loading.classList.add("hidden");

            generateBtn.disabled = false;
            generateBtn.innerText = "Generate Image";

            showError("Something went wrong. Please try again.");

            console.error(err);

        }

    });

    function showError(message) {

        error.innerHTML = message;

        error.classList.remove("hidden");

    }
    clearBtn.addEventListener("click", () => {

    prompt.value = "";

    image.src = "";

    result.classList.add("hidden");

    error.classList.add("hidden");

});

});