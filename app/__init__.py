
import os

from flask import Flask

from app.config import Config
from app.extensions import db, migrate


def create_app():
    app = Flask(__name__)

    app.config.from_object(Config)

    os.makedirs(app.instance_path, exist_ok=True)

    db.init_app(app)
    migrate.init_app(app, db)

    from app import models

    from app.routes.public import public_bp
    from app.routes.products import products_bp

    app.register_blueprint(public_bp)
    app.register_blueprint(products_bp)
    return app
