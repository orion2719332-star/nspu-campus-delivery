from flask import Blueprint, jsonify, request
from app.services.time_slots import get_all_slots, is_valid_slot

delivery_slots_bp = Blueprint("delivery_slots", __name__, url_prefix="/api/delivery-slots")


@delivery_slots_bp.get("/")
def list_slots():
    return jsonify({"slots": get_all_slots()})


@delivery_slots_bp.post("/validate")
def validate_slot():
    data = request.get_json(silent=True) or {}
    slot_id = data.get("slot_id", "")
    if not is_valid_slot(slot_id):
        return jsonify({"valid": False, "message": "Invalid delivery time slot"}), 400
    return jsonify({"valid": True, "slot_id": slot_id})