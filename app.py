from flask import Flask, render_template
import os

app = Flask(__name__)

# Home route
@app.route("/")
def home():
    return render_template("index.html")

# Optional: additional routes if needed
# @app.route("/another")
# def another():
#     return render_template("another.html")

if __name__ == "__main__":
    # Use port from environment variable (needed for Render)
    port = int(os.environ.get("PORT", 5000))
    # Listen on all network interfaces
    app.run(host="0.0.0.0", port=port, debug=True)
