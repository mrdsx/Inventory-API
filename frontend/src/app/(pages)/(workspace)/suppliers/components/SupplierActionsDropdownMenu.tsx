import { ROUTES } from "@/app/lib";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui";
import { SupplierResponse } from "@/features/supplier";
import { FileText, MoreHorizontal, Trash2 } from "lucide-react";
import { useRouter } from "next/router";

export function SupplierActionsDropdownMenu({
  supplier,
}: {
  supplier: SupplierResponse;
}) {
  {
    const router = useRouter();

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="p-0" size="xs" variant="ghost">
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            onClick={() =>
              router.push(`${ROUTES.workspace.suppliers.root}/${supplier.id}`)
            }
          >
            <FileText />
            View supplier
          </DropdownMenuItem>
          {/* TODO: implement supplier deletion */}
          <DropdownMenuItem
            onClick={() => console.log("deleted")}
            variant="destructive"
          >
            <Trash2 />
            Delete Supplier
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
}
