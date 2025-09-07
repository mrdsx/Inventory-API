"use client";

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
} from "@/components/ui";
import { SupplierResponse } from "@/features/supplier";
import { PenLine } from "lucide-react";
import { EmailField } from "./EmailField";
import { NameField } from "./NameField";
import { SubmitBtn } from "./SubmitBtn";
import { UpdateSupplierDialogProvider } from "./UpdateSupplierDialogProvider";

export function UpdateSupplierDialog({
  supplier,
}: {
  supplier: SupplierResponse;
}) {
  return (
    <UpdateSupplierDialogProvider supplier={supplier}>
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
              <NameField />
              <EmailField />
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <SubmitBtn />
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </UpdateSupplierDialogProvider>
  );
}
