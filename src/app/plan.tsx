import { useCallback, useState } from "react";
import { View, Text, TextInput, Pressable, Image, ScrollView, Modal } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../styles/styles";
import { colors } from "../styles/colors";
import { loadPieces, ClothingItem } from "../storage/pieceStorage";
import { loadOutfits, saveOutfits } from "../storage/outfitStorage";

// "2026-12-08" → "Tue Dec 8, 2026"
function prettyDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric", year: "numeric",
  });
}

// move a "YYYY-MM-DD" date by some number of days
function shiftDate(iso: string, days: number) {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString("en-CA");
}

export default function Plan() {
  const router = useRouter();
  const [pieces, setPieces] = useState<ClothingItem[]>([]);
  const [name, setName] = useState("");
  const [date, setDate] = useState(new Date().toLocaleDateString("en-CA"));
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [error, setError] = useState("");

  useFocusEffect(
    useCallback(() => {
      loadPieces().then(setPieces);
    }, [])
  );

  const selected = pieces.filter((p) => selectedIds.includes(p.id));

  function toggle(id: string) {
    setSelectedIds((ids) =>
      ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]
    );
  }

  async function save() {
    if (!name.trim() || selectedIds.length === 0) {
      setError("add an event name and at least one piece");
      return;
    }
    const outfits = await loadOutfits();
    await saveOutfits([
      ...outfits,
      { id: Date.now().toString(), name: name.trim(), date, itemIds: selectedIds },
    ]);
    setName("");
    setSelectedIds([]);
    setError("");
    router.push("/looks");
  }

  return (
    <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* top bar */}
      <View style={styles.planTopBar}>
        <Pressable onPress={() => router.back()} accessibilityLabel="Go back">
          <Ionicons name="arrow-back" size={28} color={colors.accent} />
        </Pressable>
        <Text style={styles.smallText}>PLAN LOOK</Text>
        <Ionicons name="ellipsis-horizontal" size={24} color={colors.accent} />
      </View>
      <View style={styles.divider} />

      {/* event + date */}
      <View style={{ flexDirection: "row", gap: 20 }}>
        <View style={{ flex: 1 }}>
          <Text style={styles.fieldLabel}>EVENT</Text>
          <TextInput
            style={[styles.fieldInput, { width: "100%" }]}
            value={name}
            onChangeText={setName}
            placeholder="enter a name"
            placeholderTextColor="#555"
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.fieldLabel}>DATE</Text>
          <View style={styles.dateRow}>
            <Pressable onPress={() => setDate(shiftDate(date, -1))} accessibilityLabel="Previous day">
              <Ionicons name="chevron-back" size={18} />
            </Pressable>
            <Text style={styles.fieldValue}>{prettyDate(date)}</Text>
            <Pressable onPress={() => setDate(shiftDate(date, 1))} accessibilityLabel="Next day">
              <Ionicons name="chevron-forward" size={18} />
            </Pressable>
          </View>
        </View>
      </View>

      {/* chosen pieces */}
      <View style={styles.planBoard}>
        {selected.length === 0 ? (
          <Text style={styles.smallText}>no pieces yet</Text>
        ) : (
          selected.map((p) => (
            <Pressable key={p.id} onPress={() => toggle(p.id)} accessibilityLabel={`Remove ${p.name}`}>
              <Image source={{ uri: p.photoUri }} style={styles.planTile} />
            </Pressable>
          ))
        )}
      </View>

      {/* add a piece */}
      <Pressable style={styles.addPieceBox} onPress={() => setPickerOpen(true)}>
        <Text>+ add a piece</Text>
      </Pressable>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <Pressable
        onPress={save}
        style={({ pressed }) => [
          styles.actionButton,
          { alignSelf: "center", marginTop: 20 },
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.buttonText}>save outfit</Text>
      </Pressable>

      {/* closet picker */}
      <Modal
        visible={pickerOpen}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setPickerOpen(false)}
      >
        <ScrollView style={{ flex: 1, backgroundColor: colors.mainYellow, padding: 20 }}>
          <View style={styles.planTopBar}>
            <Text style={styles.headerText}>pick pieces</Text>
            <Pressable onPress={() => setPickerOpen(false)}>
              <Text style={styles.fieldValue}>done</Text>
            </Pressable>
          </View>

          <View style={[styles.grid, { marginTop: 16 }]}>
            {pieces.map((p) => {
              const on = selectedIds.includes(p.id);
              return (
                <Pressable key={p.id} onPress={() => toggle(p.id)} accessibilityLabel={p.name}>
                  <Image source={{ uri: p.photoUri }} style={[styles.tile, on && styles.tileSelected]} />
                  {on && (
                    <Ionicons
                      name="checkmark-circle"
                      size={24}
                      color={colors.accent}
                      style={styles.tileCheck}
                    />
                  )}
                </Pressable>
              );
            })}
          </View>
        </ScrollView>
      </Modal>
    </ScrollView>
  );
}