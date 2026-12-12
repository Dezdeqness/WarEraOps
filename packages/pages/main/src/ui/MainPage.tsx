import { css, html } from "react-strict-dom";

interface MainPageProps {
  selectedMuId: string | null;
  onChangeMu: () => void;
}

export function MainPage({ selectedMuId, onChangeMu }: MainPageProps) {
  return (
    <html.div style={styles.root}>
      <html.div style={styles.header}>
        <html.span style={styles.title}>WarEraOps</html.span>

        <html.button style={styles.muButton} onClick={onChangeMu}>
          {selectedMuId ?? "Select MU"}
        </html.button>
      </html.div>

      <html.div style={styles.content}>
        <html.h1>Dashboard</html.h1>

        <html.span>
          {selectedMuId ? `Selected MU: ${selectedMuId}` : "No military unit selected"}
        </html.span>
      </html.div>
    </html.div>
  );
}

const styles = css.create({
  root: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
  },

  header: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#333333",
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
  },

  muButton: {
    paddingBlock: 8,
    paddingInline: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#555555",
  },

  content: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    padding: 16,
    gap: 16,
  },
});
