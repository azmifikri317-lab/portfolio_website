
import os

from flask import Flask, render_template, url_for

app = Flask(__name__)


@app.route("/")
def home():
    profile_image_url = (
        os.environ.get("PROFILE_IMAGE_URL", "").strip()
        or url_for("static", filename="images/profile.jpeg")
    )
    return render_template("index.html", profile_image_url=profile_image_url)


if __name__ == "__main__":
    app.run(debug=True)
