import { handleAPIFetch } from "@/app/lib";
import {
  Supplier,
  SupplierResponse,
  updateSupplier,
} from "@/features/supplier";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type DialogContextType = {
  nameInputValue: string;
  setNameInputValue: (value: string) => void;
  emailInputValue: string;
  setEmailInputValue: (value: string) => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
  emailInputRef: React.RefObject<HTMLInputElement | null>;
  isSubmitEnabled: boolean;
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  handleSubmit: () => Promise<void>;
};

type DialogProviderProps = {
  children: React.ReactNode;
  supplier: SupplierResponse;
};

const DialogContext = createContext<DialogContextType | null>(null);

export function UpdateSupplierDialogProvider({
  children,
  supplier,
}: DialogProviderProps) {
  const [nameInputValue, setNameInputValue] = useState<string>(supplier.name);
  const [emailInputValue, setEmailInputValue] = useState<string>(
    supplier.contact_email,
  );
  const [isSubmitEnabled, setIsSubmitEnabled] = useState<boolean>(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (
      nameInputValue.trim() === supplier.name &&
      emailInputValue.trim() === supplier.contact_email
    ) {
      setIsSubmitEnabled(false);
    } else {
      setIsSubmitEnabled(true);
    }
  }, [nameInputValue, emailInputValue]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && isSubmitEnabled) handleSubmit();
  }

  async function handleSubmit() {
    await handleAPIFetch(async () => {
      if (!nameInputRef.current || !emailInputRef.current) return;

      const newSupplier: Supplier = {
        name: nameInputRef.current.value,
        contact_email: emailInputRef.current.value,
      };
      await updateSupplier(newSupplier, supplier.id);
      window.location.reload();
    });
  }

  const contextValue = useMemo(
    () => ({
      nameInputValue,
      setNameInputValue,
      emailInputValue,
      setEmailInputValue,
      nameInputRef,
      emailInputRef,
      isSubmitEnabled,
      handleKeyDown,
      handleSubmit,
    }),
    [
      nameInputValue,
      setNameInputValue,
      emailInputValue,
      setEmailInputValue,
      nameInputRef,
      emailInputRef,
      isSubmitEnabled,
      handleKeyDown,
      handleSubmit,
    ],
  );

  return (
    <DialogContext.Provider value={contextValue}>
      {children}
    </DialogContext.Provider>
  );
}

export function useUpdateSupplierDialog() {
  const context = useContext(DialogContext);
  if (context === null) {
    throw new Error(
      "useUpdateSupplierDialog must be used inside UpdateSupplierDialogProvider",
    );
  }

  return context;
}
