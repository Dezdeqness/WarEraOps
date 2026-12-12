import "./WebDialog.css";

import type { PropsWithChildren } from "react";
import { useEffect, useRef } from "react";

interface WebDialogProps extends PropsWithChildren {
  onClose: () => void;
}

export function WebDialog({ children, onClose }: WebDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;

    if (!dialog) {
      return;
    }

    dialog.showModal();

    return () => {
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="app-dialog"
      aria-label="Choose a military unit"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      style={{
        width: "min(1040px, calc(100% - 32px))",
        height: "fit-content",
        maxHeight: "90dvh",
        maxWidth: "none",
        overflowY: "auto",
        overflowX: "hidden",

        margin: "auto",
        padding: 0,

        border: "1px solid #30363f",
        borderRadius: 16,

        backgroundColor: "#161c24",
        color: "#e6edf3",

        boxShadow: "0 24px 80px rgba(0, 0, 0, 0.5)",
        fontFamily: "system-ui, sans-serif",

        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "auto",
          minWidth: 0,
          minHeight: 0,
          boxSizing: "border-box",
        }}
      >
        {children}
      </div>
    </dialog>
  );
}
