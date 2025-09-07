import { handleAPIFetch, QUERY_KEYS } from "@/app/lib";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from "@/components/ui";
import { deleteSupplierById, SupplierResponse } from "@/features/supplier";
import { useQueryClient } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";

const { SUPPLIERS } = QUERY_KEYS;

export function DeleteSupplierAlertDialog({
  supplier,
}: {
  supplier: SupplierResponse;
}) {
  const queryClient = useQueryClient();

  async function handleClick() {
    handleAPIFetch(async () => {
      await deleteSupplierById(supplier.id);
      queryClient.invalidateQueries({ queryKey: [SUPPLIERS] });
    });
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button className="p-0" size="xs" variant="destructive">
          <Trash2 />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Are you sure you want to delete supplier "{supplier.name}"?
          </AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete supplier
            and remove its data from the server.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleClick}>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
