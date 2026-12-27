
from run import app
from app.extensions import db
from app.models import Category, Product


sample_data = {
    "Food": {
        "description": "Snacks and food items",
        "products": [
            ("Instant Noodles", "Quick and easy meal", 1500),
            ("Potato Chips", "Crispy potato snack", 1000),
        ],
    },
    "Drinks": {
        "description": "Beverages and refreshments",
        "products": [
            ("Bottled Water", "Drinking water", 500),
            ("Orange Juice", "Refreshing orange drink", 2000),
        ],
    },
    "Stationery": {
        "description": "Study and school supplies",
        "products": [
            ("Blue Pen", "Everyday writing pen", 700),
            ("Notebook", "Student notebook", 2500),
        ],
    },
    "Personal Care": {
        "description": "Daily personal care products",
        "products": [
            ("Tissue Pack", "Pocket tissue pack", 1000),
            ("Hand Sanitizer", "Hand cleaning sanitizer", 2500),
        ],
    },
}


with app.app_context():
    for sort_order, (category_name, data) in enumerate(sample_data.items()):

        category = Category.query.filter_by(
            name=category_name
        ).first()

        if category is None:
            category = Category(
                name=category_name,
                description=data["description"],
                sort_order=sort_order,
            )
            db.session.add(category)
            db.session.flush()

        for name, description, price in data["products"]:

            product = Product.query.filter_by(
                name=name,
                category_id=category.id
            ).first()

            if product is None:
                product = Product(
                    category_id=category.id,
                    name=name,
                    description=description,
                    selling_price=price,
                    stock_quantity=None,
                    is_active=True,
                )
                db.session.add(product)

    db.session.commit()

    print("Sample categories and products added successfully!")
