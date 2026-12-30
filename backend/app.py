from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)

# Allow frontend to communicate with backend
CORS(app)

# Python list to store names
names = []


# Home route
@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Flask Backend is running"})


# Get all names
@app.route("/names", methods=["GET"])
def get_names():

    return jsonify({
        "names": names
    })


# Add a new name
@app.route("/names", methods=["POST"])
def add_name():

    data = request.get_json()

    name = data.get("name", "").strip() if data else ""

    if not name:
        return jsonify({
            "error": "Name cannot be empty"
        }), 400

    names.append(name)

    return jsonify({
        "message": "Name added successfully",
        "names": names
    }), 201


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)