from flask import Flask
from app.routes.delivery_slots import delivery_slots_bp


def create_app():
    app = Flask(__name__)
    app.register_blueprint(delivery_slots_bp)
    return app