import { Button } from "@/components/ui";
import { useUpdateSupplierDialog } from "./UpdateSupplierDialogProvider";

export function SubmitBtn() {
  const { isSubmitEnabled, handleSubmit } = useUpdateSupplierDialog();

  return (
    <Button
      onClick={handleSubmit}
      disabled={!isSubmitEnabled}
      aria-disabled={!isSubmitEnabled}
    >
      Save changes
    </Button>
  );
}
