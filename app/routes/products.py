
from flask import Blueprint, render_template, request

from app.models import Category, Product


products_bp = Blueprint("products", __name__)


@products_bp.route("/products")
def list_products():
    search_query = request.args.get("q", "").strip()
    category_id = request.args.get("category", type=int)

    categories = (
        Category.query
        .filter_by(is_active=True)
        .order_by(Category.sort_order, Category.name)
        .all()
    )

    query = (
        Product.query
        .join(Category)
        .filter(
            Product.is_active.is_(True),
            Category.is_active.is_(True)
        )
    )

    if search_query:
        query = query.filter(
            Product.name.ilike(f"%{search_query}%")
        )

    if category_id is not None:
        query = query.filter(
            Product.category_id == category_id
        )

    products = query.order_by(
        Product.created_at.desc()
    ).all()

    return render_template(
        "products/index.html",
        products=products,
        categories=categories,
        search_query=search_query,
        selected_category_id=category_id
    )


@products_bp.route("/products/<int:product_id>")
def product_detail(product_id):
    product = (
        Product.query
        .join(Category)
        .filter(
            Product.id == product_id,
            Product.is_active.is_(True),
            Category.is_active.is_(True)
        )
        .first_or_404()
    )

    return render_template(
        "products/detail.html",
        product=product
    )
