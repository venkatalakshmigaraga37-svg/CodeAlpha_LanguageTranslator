
from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/translate", methods=["POST"])
def translate():
    data = request.get_json()

    text = data.get("text", "").strip()
    source = data.get("source", "en")
    target = data.get("target", "te")

    if not text:
        return jsonify({"error": "Please enter text."}), 400

    try:
        response = requests.get(
            "https://api.mymemory.translated.net/get",
            params={"q": text, "langpair": f"{source}|{target}"},
            timeout=15
        )
        response.raise_for_status()
        result = response.json()

        if result.get("responseStatus") != 200:
            return jsonify({"error": "Translation service error."}), 502

        translated = result["responseData"]["translatedText"]
        return jsonify({"translation": translated})

    except requests.RequestException:
        return jsonify({"error": "Unable to connect to translation service."}), 502

if __name__ == "__main__":
    app.run(debug=True)
