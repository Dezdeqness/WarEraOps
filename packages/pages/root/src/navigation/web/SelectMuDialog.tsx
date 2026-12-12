import { useAppRouter } from "../hooks";
import { SelectMuScreen } from "../screens/SelectMuScreen";
import { WebDialog } from "./WebDialog";

export function SelectMuDialog() {
  const navigation = useAppRouter();

  return (
    <WebDialog onClose={navigation.back}>
      <SelectMuScreen />
    </WebDialog>
  );
}
