import { type MilitaryUnit } from "@entities/mu";
import { css, html } from "react-strict-dom";

import { MuList } from "./MuList";

interface MuSelectorProps {
  units: MilitaryUnit[];
  selectedMuId: string | null;
  onSelect: (id: string) => void;
}

export function MuSelector({ units, selectedMuId, onSelect }: MuSelectorProps) {
  return (
    <html.div style={styles.container}>
      <MuList units={units} selectedMuId={selectedMuId} onSelect={onSelect} />
    </html.div>
  );
}

const styles = css.create({
  container: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    flexShrink: 1,
    width: "100%",
  },
});
