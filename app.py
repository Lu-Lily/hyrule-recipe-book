import requests
from flask import Flask, jsonify
from flask_cors import CORS
import csv
import os

app = Flask(__name__)
CORS(app)

CSV_PATH = os.path.join(os.path.dirname(__file__), "data", "recipes.csv")

CATEGORY_MAP = {
    "Vegetable Entrées": "Vegetable",
    "Seafood Entrées": "Seafood",
    "Poultry and Meat Entrées": "Meat",
    "Surf and Turf Entrées": "Surf & Turf",
    "Monster Foods": "Monster",
    "Fruit, Sides, and Snacks": "Snacks",
    "Desserts": "Dessert",
}


def load_recipes():
    recipes = []
    current_category = None
    current_type = None
    recipe_id = 1

    with open(CSV_PATH, newline="", encoding="utf-8") as f:
        reader = csv.reader(f)
        for row in reader:
            # Skip empty rows
            if not any(cell.strip() for cell in row):
                continue

            # Skip title rows
            if "Cooking Recipes Guide" in row[0]:
                continue

            # Detect category headers (e.g. "Vegetable Entrees")
            if row[1].strip() in CATEGORY_MAP:
                current_category = CATEGORY_MAP[row[1].strip()]
                current_type = None
                continue

            # Detect dish type (e.g. "Soup", "Stew") in column 0
            if row[0].strip():
                current_type = row[0].strip()

            # Recipe name is always in column 1
            name = row[1].strip()
            if not name or not current_category:
                continue

            # Ingredients are in columns 2-6
            ingredients = [cell.strip() for cell in row[2:7] if cell.strip()]

            recipes.append({
                "id": recipe_id,
                "name": name,
                "category": current_category,
                "type": current_type,
                "ingredients": ingredients,
            })
            recipe_id += 1

    return sorted(recipes, key=lambda r: r["name"])


@app.route("/api/recipes")
def get_recipes():
    return jsonify(load_recipes())

@app.route("/api/recipes/<int:recipe_id>")
def get_recipe(recipe_id):
    recipes = load_recipes()
    recipe = next((r for r in recipes if r["id"] == recipe_id), None)
    if not recipe:
        return jsonify({"error": "Recipe not found"}), 404
    return jsonify(recipe)


@app.route("/api/recipes/category/<category>")
def get_by_category(category):
    recipes = load_recipes()
    filtered = [r for r in recipes if r["category"].lower() == category.lower()]
    return jsonify(filtered)