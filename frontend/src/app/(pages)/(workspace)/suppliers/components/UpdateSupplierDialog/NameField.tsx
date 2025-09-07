import { Input, Label } from "@/components/ui";
import { useUpdateSupplierDialog } from "./UpdateSupplierDialogProvider";

export function NameField() {
  const { nameInputRef, nameInputValue, setNameInputValue, handleKeyDown } =
    useUpdateSupplierDialog();

  return (
    <div className="grid gap-3">
      <Label htmlFor="name">Name</Label>
      <Input
        id="name"
        value={nameInputValue}
        onChange={(e) => setNameInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        ref={nameInputRef}
      />
    </div>
  );
}
