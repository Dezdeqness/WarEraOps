import { type MilitaryUnit } from "@entities/mu";
import { css, html } from "react-strict-dom";

import { MuList } from "./MuList";

interface MuSelectorProps {
  units: MilitaryUnit[];
  selectedMuId?: string | undefined;
  onSelect: (id: string) => void;
}

export function MuSelector({ units, selectedMuId, onSelect }: MuSelectorProps) {
  return (
    <html.div style={styles.container}>
      <html.h2 style={styles.title}>Choose a military unit</html.h2>

      <MuList
        units={units}
        {...(selectedMuId !== undefined ? { selectedMuId } : {})}
        onSelect={onSelect}
      />
    </html.div>
  );
}

const styles = css.create({
  container: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    flexShrink: 1,
    minHeight: 0,
    gap: 16,
    width: "100%",
  },
  title: {
    color: "#e6edf3",
    fontSize: 22,
    width: "100%",
    fontWeight: "600",
    textAlign: {
      default: "start",
      "@media (min-width: 760px)": "center",
    },
    margin: 0,
  },
});
