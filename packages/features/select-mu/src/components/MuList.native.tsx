import { FlatList, StyleSheet, View } from "react-native";

import { MuCard } from "./MuCard";
import type { MuListProps } from "./MuList.types";

export function MuList({ units, selectedMuId, onSelect }: MuListProps) {
  console.info("MuList NATIVE");
  return (
    <FlatList
      style={styles.container}
      data={units}
      extraData={selectedMuId}
      keyExtractor={(unit) => unit.id}
      contentContainerStyle={styles.content}
      ItemSeparatorComponent={Separator}
      showsVerticalScrollIndicator={false}
      nestedScrollEnabled={true}
      renderItem={({ item }) => (
        <MuCard unit={item} selected={selectedMuId === item.id} onSelect={onSelect} />
      )}
    />
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },

  content: {
    paddingBottom: 16,
  },

  separator: {
    height: 12,
  },
});
