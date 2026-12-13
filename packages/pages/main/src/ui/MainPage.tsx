import { css, html } from "react-strict-dom";

interface MainPageProps {
  selectedMuId: string | null;
}

export function MainPage({ selectedMuId }: MainPageProps) {
  return (
    <html.div style={styles.root}>
      <html.h1>Dashboard</html.h1>

      <html.span>
        {selectedMuId ? `Selected MU: ${selectedMuId}` : "No military unit selected"}
      </html.span>
    </html.div>
  );
}

const styles = css.create({
  root: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    padding: 16,
    gap: 16,
  },
});
