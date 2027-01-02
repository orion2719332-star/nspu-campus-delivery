DEFAULT_SLOTS = [
    {"id": "slot_09_11", "label": "09:00 AM - 11:00 AM", "max_orders": 10},
    {"id": "slot_11_13", "label": "11:00 AM - 01:00 PM", "max_orders": 10},
    {"id": "slot_14_16", "label": "02:00 PM - 04:00 PM", "max_orders": 10},
    {"id": "slot_16_18", "label": "04:00 PM - 06:00 PM", "max_orders": 10},
]


def get_all_slots():
    return DEFAULT_SLOTS


def is_valid_slot(slot_id: str) -> bool:
    return any(slot["id"] == slot_id for slot in DEFAULT_SLOTS)