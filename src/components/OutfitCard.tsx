import { useState } from "react";
import { View, Text, Image, ScrollView, Pressable, Alert } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../styles/styles";
import {
  Outfit,
  isWorn,
  markOutfitWorn,
  markOutfitUnworn,
  deleteOutfit,
  formatTime,
} from "../storage/outfitStorage";
import { ClothingItem } from "../storage/pieceStorage";

type Props = {
  outfit: Outfit;
  pieces: ClothingItem[];
  // when given, the card shows "mark worn" + the edit/delete menu,
  // and calls this after a change so the page can reload
  onChange?: () => void;
};

function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  const day = d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
  return `${day} ${d.getMonth() + 1}.${String(d.getDate()).padStart(2, "0")}`;
}

export default function OutfitCard({ outfit, pieces, onChange }: Props) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const items = pieces.filter((p) => outfit.itemIds.includes(p.id));
  const today = new Date().toLocaleDateString("en-CA");
  const showActions = !!onChange;
  const worn = isWorn(outfit, today);

  async function markWorn() {
    await markOutfitWorn(outfit.id);
    onChange?.();
  }

  async function markUnworn() {
    setMenuOpen(false);
    await markOutfitUnworn(outfit.id);
    onChange?.();
  }

  function edit() {
    setMenuOpen(false);
    router.push({ pathname: "/plan", params: { id: outfit.id } });
  }

  function confirmDelete() {
    setMenuOpen(false);
    Alert.alert("delete this outfit?", `"${outfit.name}" will be removed from your lookbook.`, [
      { text: "cancel", style: "cancel" },
      {
        text: "delete",
        style: "destructive",
        onPress: async () => {
          await deleteOutfit(outfit.id);
          onChange?.();
        },
      },
    ]);
  }

  return (
    <View style={[styles.outfitCard, menuOpen && { zIndex: 10 }]}>
      <View style={[styles.outfitCardHeader, { zIndex: 10 }]}>
        <View style={styles.outfitNameRow}>
          <Text style={styles.headerText} accessibilityRole="header">{outfit.name}</Text>
          {showActions && (
            <Pressable
              onPress={() => setMenuOpen((o) => !o)}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Outfit options"
              accessibilityState={{ expanded: menuOpen }}
            >
              <Ionicons name="ellipsis-horizontal" size={22} />
            </Pressable>
          )}
        </View>
        <View style={{ alignItems: "flex-end" }}>
          {/* "TUE 12.08" is read oddly, so give screen readers the full date */}
          <Text
            style={styles.smallText}
            accessibilityLabel={new Date(outfit.date + "T00:00:00").toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          >
            {formatDate(outfit.date)}
          </Text>
          {outfit.time && <Text style={styles.outfitTime}>{formatTime(outfit.time)}</Text>}
        </View>

        {menuOpen && (
          <View style={[styles.pieceMenu, { left: 0, right: undefined }]}>
            <Pressable
              onPress={edit}
              style={({ pressed }) => [styles.pieceMenuItem, pressed && styles.pressed]}
              accessibilityRole="button"
            >
              <Ionicons name="create-outline" size={18} />
              <Text style={{ fontSize: 15 }}>edit outfit</Text>
            </Pressable>
            {worn && (
              <Pressable
                onPress={markUnworn}
                style={({ pressed }) => [styles.pieceMenuItem, pressed && styles.pressed]}
                accessibilityRole="button"
              >
                <Ionicons name="arrow-undo-outline" size={18} />
                <Text style={{ fontSize: 15 }}>mark unworn</Text>
              </Pressable>
            )}
            <Pressable
              onPress={confirmDelete}
              style={({ pressed }) => [styles.pieceMenuItem, pressed && styles.pressed]}
              accessibilityRole="button"
            >
              <Ionicons name="trash-outline" size={18} color="#C0392B" />
              <Text style={styles.pieceMenuDelete}>delete outfit</Text>
            </Pressable>
          </View>
        )}
      </View>

      <ScrollView horizontal contentContainerStyle={{ gap: 6 }}>
        {items.map((p) => (
          <Image
            key={p.id}
            source={{ uri: p.photoUri }}
            style={styles.outfitTile}
            accessible
            accessibilityRole="image"
            accessibilityLabel={p.name}
          />
        ))}
      </ScrollView>

      {showActions && !worn && (
        <Pressable
          onPress={markWorn}
          style={({ pressed }) => [styles.wornButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel={`Mark ${outfit.name} as worn`}
        >
          <Ionicons name="checkmark" size={16} />
          <Text style={styles.wornButtonText}>mark worn</Text>
        </Pressable>
      )}
    </View>
  );
}
