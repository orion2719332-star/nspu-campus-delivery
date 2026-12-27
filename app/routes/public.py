
from flask import Blueprint, render_template

from app.models import Category, Product


public_bp = Blueprint("public", __name__)


@public_bp.route("/")
def home():
    categories = (
        Category.query
        .filter_by(is_active=True)
        .order_by(Category.sort_order, Category.name)
        .all()
    )

    products = (
        Product.query
        .filter_by(is_active=True)
        .order_by(Product.created_at.desc())
        .limit(8)
        .all()
    )

    return render_template(
        "home.html",
        categories=categories,
        products=products
    )
