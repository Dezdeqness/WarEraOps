import type { ReactNode } from "react";
import { css, html } from "react-strict-dom";

import type { ModalVariant } from "./types";

export type SurfaceVariant = ModalVariant | "responsive";

interface ModalSurfaceProps {
  variant: SurfaceVariant;
  modal?: boolean;
  children: ReactNode;
}

export function ModalSurface({ variant, modal = false, children }: ModalSurfaceProps) {
  const a11y = modal ? { role: "dialog" as const, "aria-modal": true } : {};

  return (
    <html.div {...a11y} style={[styles.surface, styles[variant]]}>
      {variant === "responsive" && <html.div aria-hidden style={styles.grabber} />}

      {children}
    </html.div>
  );
}

const styles = css.create({
  surface: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    minHeight: 0,
    boxSizing: "border-box",
    backgroundColor: "#161b22",
  },

  dialog: {
    overflow: "hidden",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#30363d",
    borderRadius: 18,
    boxShadow: "0 24px 80px rgba(0, 0, 0, 0.5)",
  },

  sheet: {
    flexGrow: 1,
  },

  responsive: {
    flexShrink: 1,
    overflow: "auto",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#30363d",
    borderBottomWidth: {
      default: 1,
      "@media (max-width: 639px)": 0,
    },
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderBottomLeftRadius: {
      default: 18,
      "@media (max-width: 639px)": 0,
    },
    borderBottomRightRadius: {
      default: 18,
      "@media (max-width: 639px)": 0,
    },
    boxShadow: "0 24px 80px rgba(0, 0, 0, 0.5)",
  },

  grabber: {
    display: {
      default: "none",
      "@media (max-width: 639px)": "flex",
    },
    flexShrink: 0,
    alignSelf: "center",
    width: 36,
    height: 4,
    marginTop: 8,
    borderRadius: 2,
    backgroundColor: "#30363d",
  },
});
