import { useCallback, useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useFocusEffect } from "expo-router";
import { styles } from "../styles/styles";
import { loadOutfits, Outfit } from "../storage/outfitStorage";
import { loadPieces, ClothingItem } from "../storage/pieceStorage";
import OutfitCard from "../components/OutfitCard";

export default function Looks() {
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [pieces, setPieces] = useState<ClothingItem[]>([]);
  const [tab, setTab] = useState<"upcoming" | "worn">("upcoming");

  useFocusEffect(
    useCallback(() => {
      loadOutfits().then(setOutfits);
      loadPieces().then(setPieces);
    }, [])
  );

    const today = new Date().toLocaleDateString("en-CA");
    const shown = outfits
    .filter((o) => (tab === "upcoming" ? o.date >= today : o.date < today))
    .sort((a, b) => (tab === "upcoming" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));

  return (
    <ScrollView style={styles.body}>
      <Text style={styles.smallText}>YOUR LOOKBOOK</Text>
      <Text style={styles.brandText}>{outfits.length} looks</Text>
      <View style={styles.divider} />

      <View style={styles.toggleRow}>
        {(["upcoming", "worn"] as const).map((t) => (
          <Pressable key={t} onPress={() => setTab(t)}>
            <Text style={[styles.toggleText, tab === t && styles.toggleActive]}>{t}</Text>
          </Pressable>
        ))}
      </View>

      {shown.length === 0 ? (
        <Text style={styles.smallText}>no {tab} looks yet</Text>
      ) : (
        shown.map((o) => <OutfitCard key={o.id} outfit={o} pieces={pieces} />)
      )}
    </ScrollView>
  );
}