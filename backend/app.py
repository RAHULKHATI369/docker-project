from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/submittodoitem', methods=['POST'])
def submit_todo_item():
    data = request.get_json()
    return jsonify({
        "status": "success",
        "itemName": data.get("itemName"),
        "itemDescription": data.get("itemDescription")
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
