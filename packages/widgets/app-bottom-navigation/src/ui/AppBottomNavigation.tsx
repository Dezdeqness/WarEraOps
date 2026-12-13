import { css, html } from "react-strict-dom";

const colors = {
  background: "#10151c",
  border: "#21262d",
  active: "#58a6ff",
  inactive: "#8b949e",
};

export interface AppBottomNavigationItem<TKey extends string> {
  key: TKey;
  label: string;
  shortLabel?: string;
}

export interface AppBottomNavigationProps<TKey extends string> {
  items: readonly AppBottomNavigationItem<TKey>[];
  activeKey: TKey | null;
  onSelect: (key: TKey) => void;
  bottomInset?: number;
}

export function AppBottomNavigation<TKey extends string>({
  items,
  activeKey,
  onSelect,
  bottomInset = 0,
}: AppBottomNavigationProps<TKey>) {
  return (
    <html.nav role="tablist" style={[styles.bar, styles.inset(bottomInset)]}>
      {items.map((item) => {
        const active = item.key === activeKey;
        return (
          <html.button
            key={item.key}
            role="tab"
            aria-selected={active}
            aria-label={item.label}
            style={styles.item}
            onClick={() => onSelect(item.key)}
          >
            <html.span style={[styles.label, active ? styles.labelActive : styles.labelInactive]}>
              {item.shortLabel ?? item.label}
            </html.span>
          </html.button>
        );
      })}
    </html.nav>
  );
}

const styles = css.create({
  bar: {
    display: "flex",
    flexDirection: "row",
    alignItems: "stretch",
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
  },

  inset: (bottom: number) => ({
    paddingBottom: bottom,
  }),

  item: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    flexGrow: 1,
    flexBasis: 0,
    minHeight: 52,
    paddingBlock: 8,
    paddingInline: 2,
    backgroundColor: "transparent",
    borderWidth: 0,
    cursor: "pointer",
  },

  label: {
    fontSize: 14,
    lineHeight: "20px",
    fontWeight: "600",
  },

  labelActive: {
    color: colors.active,
  },

  labelInactive: {
    color: colors.inactive,
  },
});
