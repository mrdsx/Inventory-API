import { SupplierResponse } from "@/features/supplier";
import { ColumnDef } from "@tanstack/react-table";
import { DeleteSupplierAlertDialog, ViewSupplierBtn } from "./components";

export const SUPPLIERS_TABLE_COLUMNS: ColumnDef<SupplierResponse>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "contact_email",
    header: "Contact Email",
  },
  {
    id: "actions",
    enableHiding: false,
    size: 10,
    cell: ({ row }) => <ViewSupplierBtn supplier={row.original} />,
  },
  {
    id: "delete",
    enableHiding: false,
    size: 10,
    cell: ({ row }) => <DeleteSupplierAlertDialog supplier={row.original} />,
  },
] as const;
