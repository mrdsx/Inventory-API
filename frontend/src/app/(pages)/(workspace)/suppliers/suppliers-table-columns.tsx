import { SupplierResponse } from "@/features/supplier";
import { ColumnDef } from "@tanstack/react-table";
import {
  SupplierActionsDropdownMenu,
  UpdateSupplierDialog,
} from "./components";
import { DeleteSupplierAlertDialog } from "./components/DeleteSupplierAlertDialog";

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
    id: "update",
    enableHiding: false,
    size: 10,
    cell: ({ row }) => <UpdateSupplierDialog supplier={row.original} />,
  },
  {
    id: "actions",
    enableHiding: false,
    size: 10,
    cell: ({ row }) => <SupplierActionsDropdownMenu supplier={row.original} />,
  },
  {
    id: "delete",
    enableHiding: false,
    size: 10,
    cell: ({ row }) => <DeleteSupplierAlertDialog supplier={row.original} />,
  },
] as const;
