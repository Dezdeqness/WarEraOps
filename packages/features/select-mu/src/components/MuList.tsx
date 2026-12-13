import { css, html } from "react-strict-dom";

import { MuCard } from "./MuCard";
import type { MuListProps } from "./MuList.types";

export function MuList({ units, selectedMuId, onSelect }: MuListProps) {
  return (
    <html.div style={styles.container}>
      {units.map((unit) => (
        <html.div key={unit.id} style={styles.item}>
          <MuCard unit={unit} selected={selectedMuId === unit.id} onSelect={onSelect} />
        </html.div>
      ))}
    </html.div>
  );
}

const styles = css.create({
  container: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: 10,
    columnGap: 10,
    width: "100%",
  },

  item: {
    width: {
      default: "100%",
      "@media (min-width: 820px)": "calc(50% - 5px)",
    },
  },
});
