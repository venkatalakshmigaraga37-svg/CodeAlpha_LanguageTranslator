
const translateBtn = document.getElementById("translateBtn");
const copyBtn = document.getElementById("copyBtn");

translateBtn.addEventListener("click", async () => {
    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLanguage").value;
    const target = document.getElementById("targetLanguage").value;
    const output = document.getElementById("outputText");
    const message = document.getElementById("message");

    if (!text.trim()) {
        message.textContent = "Please enter some text.";
        return;
    }

    message.textContent = "Translating...";
    output.textContent = "";

    try {
        const response = await fetch("/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ text, source, target })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Translation failed.");
        }

        output.textContent = data.translation;
        message.textContent = "Translation completed!";
    } catch (error) {
        message.textContent = error.message;
    }
});

copyBtn.addEventListener("click", async () => {
    const text = document.getElementById("outputText").textContent;

    try {
        await navigator.clipboard.writeText(text);
        document.getElementById("message").textContent = "Copied!";
    } catch {
        document.getElementById("message").textContent = "Copy failed.";
    }
});
