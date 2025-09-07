import { Input, Label } from "@/components/ui";
import { useUpdateSupplierDialog } from "./UpdateSupplierDialogProvider";

export function EmailField() {
  const { emailInputRef, emailInputValue, setEmailInputValue, handleKeyDown } =
    useUpdateSupplierDialog();

  return (
    <div className="grid gap-3">
      <Label htmlFor="contact-email">Contact Email</Label>
      <Input
        id="contact-email"
        value={emailInputValue}
        onChange={(e) => setEmailInputValue(e.target.value)}
        ref={emailInputRef}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
}
