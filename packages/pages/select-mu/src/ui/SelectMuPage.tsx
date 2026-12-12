import type { MilitaryUnit } from "@entities/mu";
import { MuSelector } from "@features/select-mu";
import { css, html } from "react-strict-dom";

interface SelectMuPageProps {
  units: MilitaryUnit[];
  loading: boolean;
  error: string | null;
  selectedMuId?: string | undefined;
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
      <html.div style={styles.content}>
        <html.button onClick={onCancel}>Cancel</html.button>
        {loading && units.length === 0 ? (
          <html.span style={styles.message}>Loading military units...</html.span>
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
    </html.div>
  );
}

const styles = css.create({
  screen: {
    display: "flex",
    flexDirection: "column",
    flexGrow: {
      default: 0,
      "@platform native": 1,
    },
    flexShrink: {
      default: 0,
      "@platform native": 1,
    },
    flexBasis: {
      default: "auto",
      "@platform native": 0,
    },
    minHeight: 0,
    backgroundColor: "#0d1117",
  },

  content: {
    display: "flex",
    flexDirection: "column",
    flexGrow: {
      default: 0,
      "@platform native": 1,
    },
    flexShrink: {
      default: 0,
      "@platform native": 1,
    },
    minHeight: 0,
    alignSelf: "center",
    width: "100%",
    maxWidth: 1120,
    padding: 16,
    gap: 24,
    boxSizing: "border-box",
  },

  description: {
    fontFamily: "Arial, sans-serif",
    color: "#8b949e",
    fontSize: 14,
    lineHeight: 1.4,
  },
  message: {
    color: "#8b949e",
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
    backgroundColor: "#21262d",
    borderRadius: 8,
    padding: 12,
  },
  retryText: {
    color: "#e6edf3",
    fontSize: 14,
  },
});
