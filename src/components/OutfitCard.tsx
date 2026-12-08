import { View, Text, Image, ScrollView } from "react-native";
import { styles } from "../styles/styles";
import { Outfit } from "../storage/outfitStorage";
import { ClothingItem } from "../storage/pieceStorage";

type Props = { outfit: Outfit; pieces: ClothingItem[] };

function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  const day = d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
  return `${day} ${d.getMonth() + 1}.${String(d.getDate()).padStart(2, "0")}`;
}

export default function OutfitCard({ outfit, pieces }: Props) {
  const items = pieces.filter((p) => outfit.itemIds.includes(p.id));

  return (
    <View style={styles.outfitCard}>
      <View style={styles.outfitCardHeader}>
        <Text style={styles.headerText}>{outfit.name}</Text>
        <Text style={styles.smallText}>{formatDate(outfit.date)}</Text>
      </View>

      <ScrollView horizontal contentContainerStyle={{ gap: 6 }}>
        {items.map((p) => (
          <Image key={p.id} source={{ uri: p.photoUri }} style={styles.outfitTile} />
        ))}
      </ScrollView>
    </View>
  );
}