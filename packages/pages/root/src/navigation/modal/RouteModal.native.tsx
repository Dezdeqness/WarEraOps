import { css, html } from "react-strict-dom";

import { ModalSurface } from "./ModalSurface";
import type { RouteModalProps } from "./types";

export function RouteModal({ onClose, mobileVariant = "dialog", children }: RouteModalProps) {
  if (mobileVariant === "sheet") {
    return (
      <ModalSurface variant="sheet" modal>
        {children}
      </ModalSurface>
    );
  }

  return (
    <html.div style={styles.overlay}>
      <html.div role="button" aria-label="Close" style={styles.backdrop} onClick={onClose} />

      <html.div style={styles.slot}>
        <ModalSurface variant="dialog" modal>
          {children}
        </ModalSurface>
      </html.div>
    </html.div>
  );
}

const styles = css.create({
  overlay: {
    position: "relative",
    display: "flex",
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },

  backdrop: {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(0, 0, 0, 0.65)",
  },

  slot: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    maxWidth: 560,
    maxHeight: "85%",
  },
});
