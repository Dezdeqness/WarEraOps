import { useEffect, useRef } from "react";

import { ModalSurface } from "./ModalSurface";
import type { RouteModalProps } from "./types";

const CLASS_NAME = "route-modal";

const CSS = `
.${CLASS_NAME} {
  box-sizing: border-box;
  width: min(1040px, calc(100% - 32px));
  max-width: none;
  max-height: 90dvh;
  margin: auto;
  padding: 0;
  border: none;
  background: transparent;
  color: #e6edf3;
  overflow: visible;
}
.${CLASS_NAME}[open] {
  display: flex;
  flex-direction: column;
  animation: ${CLASS_NAME}-in 160ms ease-out;
}
.${CLASS_NAME}::backdrop {
  background-color: rgba(0, 0, 0, 0.65);
}
@keyframes ${CLASS_NAME}-in {
  from { opacity: 0; transform: scale(0.97); }
}
@media (max-width: 639px) {
  .${CLASS_NAME} {
    width: 100%;
    margin: auto 0 0;
  }
  .${CLASS_NAME}[open] {
    animation: ${CLASS_NAME}-sheet-in 220ms ease-out;
  }
}
@keyframes ${CLASS_NAME}-sheet-in {
  from { transform: translateY(100%); }
}
@media (prefers-reduced-motion: reduce) {
  .${CLASS_NAME}[open] { animation: none; }
}
`;

export function RouteModal({ onClose, children }: RouteModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;

    if (!dialog || dialog.open) {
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
      className={CLASS_NAME}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <style href={CLASS_NAME} precedence="default">
        {CSS}
      </style>

      <ModalSurface variant="responsive">{children}</ModalSurface>
    </dialog>
  );
}
