import type { MilitaryUnit } from "@entities/mu";
import { useState } from "react";
import { css, html } from "react-strict-dom";

interface MuCardProps {
  unit: MilitaryUnit;
  selected: boolean;
  onSelect: (id: string) => void;
}

export function MuCard({ unit, selected, onSelect }: MuCardProps) {
  const [pressed, setPressed] = useState(false);

  return (
    <html.button
      disabled={!unit.active}
      onClick={() => onSelect(unit.id)}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={[
        styles.container,
        selected && styles.selected,
        pressed && unit.active && styles.pressed,
        !unit.active && styles.disabled,
      ]}
    >
      <html.div style={styles.head}>
        <html.img src={unit.avatar} alt={unit.name} style={styles.avatar} />

        <html.div style={styles.content}>
          <html.span style={styles.name}>{unit.name}</html.span>

          <html.span style={styles.members}>Members: {unit.members}</html.span>
        </html.div>

        {!unit.active && (
          <html.span style={styles.sleeping}>
            <html.span style={styles.sleepingText}>Off</html.span>
          </html.span>
        )}
      </html.div>

      {unit.active && <html.span style={styles.arrow}>↗</html.span>}
    </html.button>
  );
}

const styles = css.create({
  container: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    justifyContent: "center",
    width: "100%",
    minWidth: 0,
    paddingBlock: 12,
    paddingInline: 14,
    boxSizing: "border-box",

    backgroundColor: {
      default: "#161b22",
      ":hover": "#18212c",
    },

    borderWidth: 1,
    borderStyle: "solid",
    borderColor: {
      default: "#30363d",
      ":hover": "#58a6ff",
    },
    borderRadius: 14,
    cursor: "pointer",
  },

  selected: {
    borderColor: "#5fa069",
  },

  disabled: {
    opacity: 0.55,
    cursor: "default",
    backgroundColor: "#161b22",
    borderColor: "#30363d",
  },

  head: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    minWidth: 0,
    gap: 12,
    paddingRight: 22,
    boxSizing: "border-box",
  },
  pressed: {
    backgroundColor: "#30363d",
    opacity: 0.85,
    transform: "scale(0.98)",
  },
  avatar: {
    width: 48,
    height: 48,
    flexGrow: 0,
    flexShrink: 0,
    borderRadius: 12,
    objectFit: "contain",
  },
  content: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
    gap: 4,
  },

  name: {
    color: "#e6edf3",
    fontSize: 20,
    fontWeight: "800",
    lineHeight: "23px",
    textAlign: "start",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "100%",
  },

  members: {
    color: "#8b949e",
    fontSize: 15,
    lineHeight: "22px",
  },

  sleeping: {
    flexShrink: 0,
    paddingBlock: 3,
    paddingInline: 10,
    borderRadius: 999,
    backgroundColor: "#1c2129",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#30363d",
  },

  sleepingText: {
    color: "#8b949e",
    fontSize: 13,
    fontWeight: "600",
    lineHeight: "16px",
    whiteSpace: "nowrap",
  },

  arrow: {
    position: "absolute",
    top: 12,
    right: 12,
    color: "#8b949e",
    fontSize: 16,
  },
});
