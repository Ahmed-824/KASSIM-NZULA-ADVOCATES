from flask import request, jsonify

def register_routes(app):

    @app.route("/contact", methods=["POST"])

    def contact():

        data = request.get_json()

        print(data)

        return jsonify({"message":"Form received"})