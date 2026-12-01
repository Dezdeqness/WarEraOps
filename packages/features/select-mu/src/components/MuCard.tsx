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

          <html.span style={styles.members}>{unit.members} members</html.span>
        </html.div>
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
    minHeight: 100,
    paddingBlock: 18,
    paddingInline: 20,
    boxSizing: "border-box",

    backgroundColor: {
      default: "#161b22",
      ":hover": "#1c2129",
      ":active": "#30363d",
    },

    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#30363d",
    borderRadius: 12,
    cursor: "pointer",
  },

  selected: {
    borderColor: "#3fb950",
  },

  disabled: {
    opacity: 0.65,
    cursor: "default",
  },

  head: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    minWidth: 0,
    gap: 16,
    paddingRight: 20,
    boxSizing: "border-box",
  },
  pressed: {
    backgroundColor: "#30363d",
    opacity: 0.85,
    transform: "scale(0.98)",
  },
  avatar: {
    width: {
      default: 64,
      "@media (min-width: 560px)": 46,
    },
    height: {
      default: 64,
      "@media (min-width: 560px)": 46,
    },
    flexGrow: 0,
    flexShrink: 0,
    borderRadius: 14,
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
    fontSize: 22,
    fontWeight: "800",
    lineHeight: 1.2,
    textAlign: "start",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "100%",
  },

  members: {
    color: "#8b949e",
    fontSize: 15,
    lineHeight: 1.3,
  },

  arrow: {
    position: "absolute",
    top: 18,
    right: 18,
    color: "#8b949e",
    fontSize: 18,
  },
});
