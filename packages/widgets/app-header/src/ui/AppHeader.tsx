import type { ReactNode } from "react";
import { css, html } from "react-strict-dom";

const colors = {
  panel: "#161b22",
  chip: "#1c2129",
  line: "#21262d",
  line2: "#30363d",
  fg: "#e6edf3",
  dim: "#8b949e",
};

export interface AppHeaderUnit {
  name: string;
  avatar: string | null;
}

export interface AppHeaderProps {
  unit: AppHeaderUnit | null;
  onChangeUnit: () => void;
  unitButton?: "always" | "narrow";
  children?: ReactNode;
  actions?: ReactNode;
}

export function AppHeader({
  unit,
  onChangeUnit,
  unitButton = "always",
  children,
  actions,
}: AppHeaderProps) {
  const label = unit ? `${unit.name || "Unit"} · change unit` : "Choose a unit";
  const letter = unit !== null && unit.name.length > 0 ? unit.name.slice(0, 1) : "?";

  return (
    <html.header style={styles.root}>
      <html.button
        aria-label={label}
        style={[styles.unit, unitButton === "narrow" && styles.narrowOnly]}
        onClick={onChangeUnit}
      >
        {unit?.avatar ? (
          <html.img src={unit.avatar} alt="" style={styles.avatar} />
        ) : (
          <html.span style={[styles.avatar, styles.avatarEmpty]}>
            <html.span style={styles.avatarLetter}>{letter}</html.span>
          </html.span>
        )}

        {unit === null && <html.span style={styles.unitText}>Choose a unit</html.span>}

        <html.span style={styles.chevron} />
      </html.button>

      <html.div style={styles.middle}>{children}</html.div>

      {actions !== undefined && <html.div style={styles.actions}>{actions}</html.div>}
    </html.header>
  );
}

const AVATAR = 28;

const styles = css.create({
  root: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    minHeight: 56,
    paddingBlock: 10,
    paddingInline: 12,
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.line,
    borderRadius: 14,
  },

  unit: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    flexShrink: 0,
    gap: 4,
    paddingBlock: 2,
    paddingInlineStart: 2,
    paddingInlineEnd: 6,
    backgroundColor: "transparent",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: {
      default: colors.line,
      ":hover": colors.line2,
    },
    borderRadius: 999,
    cursor: "pointer",
  },

  narrowOnly: {
    display: {
      default: "flex",
      "@media (min-width: 900px)": "none",
    },
  },

  avatar: {
    width: AVATAR,
    height: AVATAR,
    borderRadius: AVATAR / 2,
    objectFit: "contain",
  },

  avatarEmpty: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.chip,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.line2,
  },

  avatarLetter: {
    color: colors.dim,
    fontSize: 13,
    lineHeight: "16px",
    fontWeight: "700",
  },

  unitText: {
    color: colors.fg,
    fontSize: 14,
    lineHeight: "18px",
    paddingInline: 4,
  },

  chevron: {
    flexShrink: 0,
    width: 7,
    height: 7,
    marginInline: 4,
    marginBottom: 3,
    borderRightWidth: 1.5,
    borderBottomWidth: 1.5,
    borderRightStyle: "solid",
    borderBottomStyle: "solid",
    borderRightColor: colors.dim,
    borderBottomColor: colors.dim,
    transform: "rotate(45deg)",
  },

  middle: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
  },

  actions: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    flexShrink: 0,
    gap: 8,
  },
});
