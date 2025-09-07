from enum import Enum


class SupplierResponseMsg(str, Enum):
    failed_to_update_supplier = "Failed to update supplier"
    supplier_already_exists = "Supplier already exists"
    supplier_created = "Successfully created new supplier"
    supplier_deleted = "Supplier successfully deleted"
    supplier_not_found = "Supplier not found"
