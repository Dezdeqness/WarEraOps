import type { ReactNode } from "react";
import { css, html } from "react-strict-dom";

const colors = {
  background: "#10151c",
  border: "#21262d",
  activeBackground: "#1c2129",
  accent: "#58a6ff",
  active: "#e6edf3",
  inactive: "#8b949e",
};

export interface AppSidebarItem<TKey extends string> {
  key: TKey;
  label: string;
}

export interface AppSidebarUnit {
  name: string;
  avatar: string | null;
  members: number | null;
}

export interface AppSidebarProps<TKey extends string> {
  items: readonly AppSidebarItem<TKey>[];
  activeKey: TKey | null;
  onSelect: (key: TKey) => void;
  unit: AppSidebarUnit | null;
  appName: string;
  onChangeUnit: (() => void) | null;
  footer?: ReactNode;
}

export function AppSidebar<TKey extends string>({
  items,
  activeKey,
  onSelect,
  unit,
  appName,
  onChangeUnit,
  footer,
}: AppSidebarProps<TKey>) {
  const brand = unit === null && onChangeUnit === null;
  const label = unit ? `${unit.name || "Unit"} · change unit` : "Choose a unit";
  const title = unit ? unit.name : brand ? appName : "Choose a unit";
  const letter = title.length > 0 ? title.slice(0, 1) : "?";

  const unitContent = (
    <>
      {unit?.avatar ? (
        <html.img src={unit.avatar} alt="" style={styles.unitAvatar} />
      ) : (
        <html.span style={[styles.unitAvatar, styles.unitMark]}>
          <html.span style={styles.unitLetter}>{letter}</html.span>
        </html.span>
      )}

      <html.span style={styles.unitText}>
        <html.span style={styles.unitName}>{title}</html.span>

        {unit !== null && unit.members !== null && (
          <html.span style={styles.unitMembers}>{unit.members} members</html.span>
        )}
      </html.span>

      {onChangeUnit && <html.span style={styles.chevron} />}
    </>
  );

  return (
    <html.aside style={styles.root}>
      {onChangeUnit ? (
        <html.button aria-label={label} style={styles.unit} onClick={onChangeUnit}>
          {unitContent}
        </html.button>
      ) : (
        <html.div aria-label={title} style={[styles.unit, styles.unitStatic]}>
          {unitContent}
        </html.div>
      )}

      <html.nav role="tablist" aria-orientation="vertical" style={styles.list}>
        {items.map((item) => {
          const active = item.key === activeKey;
          return (
            <html.button
              key={item.key}
              role="tab"
              aria-selected={active}
              aria-label={item.label}
              style={[styles.item, active && styles.itemActive]}
              onClick={() => onSelect(item.key)}
            >
              <html.span style={[styles.label, active ? styles.labelActive : styles.labelInactive]}>
                {item.label}
              </html.span>
            </html.button>
          );
        })}
      </html.nav>

      {footer !== undefined && <html.div style={styles.footer}>{footer}</html.div>}
    </html.aside>
  );
}

const styles = css.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 22,
    width: 236,
    height: "100%",
    paddingBlock: 20,
    paddingInline: 14,
    backgroundColor: colors.background,
    borderRightWidth: 1,
    borderRightStyle: "solid",
    borderRightColor: colors.border,
  },

  unit: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingBlock: 6,
    paddingInline: 6,
    borderRadius: 12,
    borderWidth: 0,
    backgroundColor: {
      default: "transparent",
      ":hover": colors.activeBackground,
    },
    cursor: "pointer",
    textAlign: "left",
  },

  unitStatic: {
    backgroundColor: "transparent",
    cursor: "default",
  },

  unitAvatar: {
    width: 46,
    height: 46,
    borderRadius: 12,
    flexShrink: 0,
    objectFit: "contain",
  },

  unitMark: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.activeBackground,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#30363d",
  },

  unitLetter: {
    color: colors.accent,
    fontSize: 14,
    lineHeight: "18px",
    fontWeight: "700",
  },

  unitText: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    minWidth: 0,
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
    borderRightColor: colors.inactive,
    borderBottomColor: colors.inactive,
    transform: "rotate(45deg)",
  },

  unitName: {
    color: colors.active,
    fontSize: 17,
    lineHeight: "20px",
    fontWeight: "700",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },

  unitMembers: {
    color: colors.inactive,
    fontSize: 14,
    lineHeight: "18px",
  },

  list: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },

  item: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    paddingBlock: 10,
    paddingInline: 12,
    borderRadius: 10,
    borderWidth: 0,
    backgroundColor: {
      default: "transparent",
      ":hover": colors.activeBackground,
    },
    cursor: "pointer",
    textAlign: "left",
  },

  itemActive: {
    backgroundColor: colors.activeBackground,
    boxShadow: `inset 2px 0 0 ${colors.accent}`,
  },

  label: {
    fontSize: 16,
    lineHeight: "22px",
    fontWeight: "600",
  },

  labelActive: {
    color: colors.active,
  },

  labelInactive: {
    color: colors.inactive,
  },

  footer: {
    marginTop: "auto",
  },
});
