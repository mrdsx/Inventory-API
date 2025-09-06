import { handleAPIFetch } from "@/app/lib";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from "@/components/ui";
import {
  Supplier,
  SupplierResponse,
  updateSupplier,
} from "@/features/supplier";
import { PenLine } from "lucide-react";
import { useRef } from "react";

export function UpdateSupplierDialog({
  supplier,
}: {
  supplier: SupplierResponse;
}) {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleSubmit();
  }

  async function handleSubmit() {
    await handleAPIFetch(async () => {
      if (nameInputRef.current === null || emailInputRef.current === null)
        return;

      const newSupplier: Supplier = {
        name: nameInputRef.current.value,
        contact_email: emailInputRef.current.value,
      };
      await updateSupplier(newSupplier, supplier.id);

      window.location.reload();
    });
  }

  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="p-0" size="xs" variant="ghost">
            <PenLine />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Supplier</DialogTitle>
            <DialogDescription>Make changes to supplier.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                defaultValue={supplier.name}
                ref={nameInputRef}
                onKeyDown={handleKeyDown}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="contact-email">Contact Email</Label>
              <Input
                id="contact-email"
                defaultValue={supplier.contact_email}
                ref={emailInputRef}
                onKeyDown={handleKeyDown}
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleSubmit}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
