import { useCallback, useState } from "react";
import { View, Text, Pressable, Image, ScrollView } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { styles } from "../styles/styles";
import { loadPieces, ClothingItem } from "../storage/pieceStorage";

const filters = ["all", "top", "bottom", "outerwear", "shoes", "accessory"];

export default function Closet() {
  const router = useRouter();
  const [pieces, setPieces] = useState<ClothingItem[]>([]);
  const [filter, setFilter] = useState("all");

  useFocusEffect(
    useCallback(() => {
      loadPieces().then(setPieces);
    }, [])
  );

  const shown = pieces.filter((p) => filter === "all" || p.category === filter);

  return (
    <ScrollView style={styles.body}>
      <Text style={styles.smallText}>YOUR CLOSET</Text>
      <Text style={styles.brandText} accessibilityRole="header">{pieces.length} pieces</Text>
      <View style={styles.divider} />

      <ScrollView horizontal contentContainerStyle={{ gap: 8 }}>
        {filters.map((f) => (
          <Pressable
            key={f}
            onPress={() => setFilter(f)}
            style={[styles.chip, filter === f && styles.chipActive]}
            accessibilityRole="button"
            accessibilityLabel={`filter: ${f}`}
            accessibilityState={{ selected: filter === f }}
          >
            <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>{f}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.grid}>
        {shown.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => router.push(`/piece/${item.id}` as any)}
            accessibilityRole="button"
            accessibilityLabel={`${item.name}, ${item.category}`}
            accessibilityHint="opens details for this piece"
          >
            <Image source={{ uri: item.photoUri }} style={styles.tile} />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}