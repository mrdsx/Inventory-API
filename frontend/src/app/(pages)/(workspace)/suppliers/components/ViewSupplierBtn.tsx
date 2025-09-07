"use client";

import { ROUTES } from "@/app/lib";
import { Button } from "@/components/ui";
import { SupplierResponse } from "@/features/supplier";
import { FileText } from "lucide-react";
import { useRouter } from "next/navigation";

export function ViewSupplierBtn({ supplier }: { supplier: SupplierResponse }) {
  const router = useRouter();
  const { id } = supplier;

  function handleClick() {
    router.push(`${ROUTES.workspace.suppliers.root}/${id}`);
  }

  return (
    <Button className="p-0" size="xs" variant="ghost" onClick={handleClick}>
      <FileText />
    </Button>
  );
}
