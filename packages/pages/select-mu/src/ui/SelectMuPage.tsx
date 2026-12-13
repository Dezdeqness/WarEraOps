import type { MilitaryUnit } from "@entities/mu";
import { MuSelector } from "@features/select-mu";
import { css, html } from "react-strict-dom";

interface SelectMuPageProps {
  units: MilitaryUnit[];
  loading: boolean;
  error: string | null;
  selectedMuId: string | null;
  onSelect: (id: string) => void;
  onRetry: () => void;
  onCancel: () => void;
}

export function SelectMuPage({
  units,
  loading,
  error,
  selectedMuId,
  onSelect,
  onRetry,
  onCancel,
}: SelectMuPageProps) {
  return (
    <html.div style={styles.screen}>
      <html.div style={styles.head}>
        <html.h3 style={styles.title}>Choose a military unit</html.h3>

        <html.button aria-label="Close" style={styles.close} onClick={onCancel}>
          <html.span style={styles.closeText}>{"\u2715"}</html.span>
        </html.button>
      </html.div>

      <html.p style={styles.description}>
        The server collects battles for these units. Picking one reloads the screens for it.
      </html.p>

      {loading && units.length === 0 ? (
        <html.span style={styles.message}>Loading military units…</html.span>
      ) : error && units.length === 0 ? (
        <html.div style={styles.errorContainer}>
          <html.span style={styles.error}>{error}</html.span>

          <html.button style={styles.retry} onClick={onRetry}>
            <html.span style={styles.retryText}>Try again</html.span>
          </html.button>
        </html.div>
      ) : (
        <MuSelector units={units} selectedMuId={selectedMuId} onSelect={onSelect} />
      )}
    </html.div>
  );
}

const colors = {
  chip: "#1c2129",
  line2: "#30363d",
  fg: "#e6edf3",
  dim: "#8b949e",
};

const styles = css.create({
  screen: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: "auto",
    padding: 16,
    boxSizing: "border-box",
  },

  head: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  title: {
    flexGrow: 1,
    flexShrink: 1,
    margin: 0,
    color: colors.fg,
    fontSize: 20,
    lineHeight: "26px",
    fontWeight: "700",
  },

  close: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.chip,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: {
      default: colors.line2,
      ":hover": "#58a6ff",
    },
    cursor: "pointer",
  },

  closeText: {
    color: colors.fg,
    fontSize: 16,
    lineHeight: "20px",
  },

  description: {
    marginTop: 6,
    marginBottom: 14,
    marginInline: 0,
    color: colors.dim,
    fontSize: 18,
    lineHeight: "26px",
  },

  note: {
    marginTop: 16,
    marginBottom: 0,
    marginInline: 0,
    color: colors.dim,
    fontSize: 14,
    lineHeight: "20px",
    textAlign: "center",
  },

  message: {
    color: colors.dim,
    textAlign: "center",
    padding: 24,
  },

  errorContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 16,
  },

  error: {
    color: "#e5484d",
    fontSize: 14,
  },

  retry: {
    backgroundColor: colors.chip,
    borderRadius: 8,
    padding: 12,
  },

  retryText: {
    color: colors.fg,
    fontSize: 14,
  },
});
