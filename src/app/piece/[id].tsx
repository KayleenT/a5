import { useCallback, useState } from "react";
import { View, Text, Image, Pressable, Alert, ScrollView } from "react-native";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../../styles/styles";
import { loadPieces, savePieces, ClothingItem } from "../../storage/pieceStorage";
import { loadOutfits, saveOutfits, Outfit, isWorn } from "../../storage/outfitStorage";

export default function PieceDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [pieces, setPieces] = useState<ClothingItem[]>([]);
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setMenuOpen(false);
      Promise.all([loadPieces(), loadOutfits()]).then(([p, o]) => {
        setPieces(p);
        setOutfits(o);
        setLoaded(true);
      });
    }, [])
  );

  const index = pieces.findIndex((p) => p.id === id);
  const piece = pieces[index];

  if (!loaded) return <View style={styles.body} />;

  if (!piece) {
    return (
      <View style={styles.body}>
        <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Go back">
          <Ionicons name="arrow-back" size={28} />
        </Pressable>
        <Text style={styles.smallText}>this piece doesn't exist anymore</Text>
      </View>
    );
  }

  // stats come from worn outfits (marked worn, or dated before today)
  const today = new Date().toLocaleDateString("en-CA");
  const wornDates = outfits
    .filter((o) => isWorn(o, today) && o.itemIds.includes(piece.id))
    .map((o) => o.date)
    .sort();
  const timesWorn = wornDates.length;
  const lastWorn = wornDates[wornDates.length - 1];
  const daysSinceWear = lastWorn
    ? Math.floor(
        (new Date(today + "T00:00:00").getTime() - new Date(lastWorn + "T00:00:00").getTime()) /
          86400000
      )
    : null;
  const costPerWear =
    piece.cost != null ? Math.round(piece.cost / Math.max(timesWorn, 1)) : null;

  const tagLine = [piece.category, ...piece.tags].join(" · ");

  function confirmDelete() {
    setMenuOpen(false);
    Alert.alert("delete this item?", `${piece.name} will be removed from your closet and any looks.`, [
      { text: "cancel", style: "cancel" },
      { text: "delete", style: "destructive", onPress: deletePiece },
    ]);
  }

  async function deletePiece() {
    await savePieces(pieces.filter((p) => p.id !== piece.id));
    // also take it out of any saved looks
    await saveOutfits(
      outfits.map((o) => ({ ...o, itemIds: o.itemIds.filter((i) => i !== piece.id) }))
    );
    router.back();
  }

  return (
    <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.pieceTopBar}>
        <Pressable onPress={() => router.back()} hitSlop={10} accessibilityRole="button" accessibilityLabel="Go back">
          <Ionicons name="arrow-back" size={28} />
        </Pressable>
        <Text style={styles.pieceNumber}>PIECE NO. {index + 1}</Text>
        <Pressable
          onPress={() => setMenuOpen((o) => !o)}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="More options"
          accessibilityState={{ expanded: menuOpen }}
        >
          <Ionicons name="ellipsis-horizontal" size={26} />
        </Pressable>

        {menuOpen && (
          <View style={styles.pieceMenu}>
            <Pressable
              onPress={confirmDelete}
              style={({ pressed }) => [styles.pieceMenuItem, pressed && styles.pressed]}
              accessibilityRole="button"
            >
              <Ionicons name="trash-outline" size={18} color="#C0392B" />
              <Text style={styles.pieceMenuDelete}>delete this item</Text>
            </Pressable>
          </View>
        )}
      </View>

      <View style={styles.divider} />

      <View style={styles.piecePhotoBox}>
        <Image
          source={{ uri: piece.photoUri }}
          style={styles.piecePhoto}
          accessible
          accessibilityRole="image"
          accessibilityLabel={`photo of ${piece.name}`}
        />
      </View>

      <Text style={styles.pieceName} accessibilityRole="header">{piece.name}</Text>
      <Text style={styles.pieceTags}>{tagLine}</Text>

      <View style={styles.divider} />

      <View style={styles.pieceStatsRow}>
        {/* each stat reads as one phrase instead of "dash" + a split-up label */}
        <View
          style={styles.pieceStat}
          accessible
          accessibilityLabel={
            daysSinceWear != null ? `${daysSinceWear} days since last wear` : "not worn yet"
          }
        >
          <Text style={styles.pieceStatNumber}>{daysSinceWear ?? "—"}</Text>
          <Text style={styles.pieceStatLabel}>DAYS SINCE{"\n"}LAST WEAR</Text>
        </View>
        <View style={styles.pieceStat} accessible accessibilityLabel={`worn ${timesWorn} times`}>
          <Text style={styles.pieceStatNumber}>{timesWorn}</Text>
          <Text style={styles.pieceStatLabel}>TIMES{"\n"}WORN</Text>
        </View>
        <View
          style={styles.pieceStat}
          accessible
          accessibilityLabel={
            costPerWear != null ? `${costPerWear} dollars cost per wear` : "no cost entered"
          }
        >
          <Text style={styles.pieceStatNumber}>
            {costPerWear != null ? `$${costPerWear}` : "—"}
          </Text>
          <Text style={styles.pieceStatLabel}>COST PER{"\n"}WEAR</Text>
        </View>
      </View>

      <View style={styles.divider} />
    </ScrollView>
  );
}
