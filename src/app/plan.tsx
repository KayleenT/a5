import { useCallback, useRef, useState } from "react";
import { View, Text, TextInput, Pressable, Image, ScrollView, Modal, AccessibilityInfo } from "react-native";
import { useFocusEffect, useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { styles } from "../styles/styles";
import { colors } from "../styles/colors";
import { loadPieces, ClothingItem } from "../storage/pieceStorage";
import { loadOutfits, saveOutfits, formatTime } from "../storage/outfitStorage";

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

// the wheel works with Date objects; we store "HH:MM"
function timeToDate(time: string) {
  const [h, m] = time.split(":").map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
}
function dateToTime(d: Date) {
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export default function Plan() {
  const router = useRouter();
  const navigation = useNavigation();
  // ?id=... means we're editing an existing outfit
  const { id: editId } = useLocalSearchParams<{ id?: string }>();
  const [pieces, setPieces] = useState<ClothingItem[]>([]);
  const [name, setName] = useState("");
  const [date, setDate] = useState(new Date().toLocaleDateString("en-CA"));
  const [time, setTime] = useState<string | null>(null); // null = no time
  const [timePickerOpen, setTimePickerOpen] = useState(false);
  const [draftTime, setDraftTime] = useState("12:00"); // what the wheel shows before "select"

  function openTimePicker() {
    setDraftTime(time ?? "12:00");
    setTimePickerOpen(true);
  }
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [error, setError] = useState("");
  const wasEditing = useRef(false);

  function resetForm() {
    setName("");
    setDate(new Date().toLocaleDateString("en-CA"));
    setTime(null);
    setSelectedIds([]);
    setError("");
  }

  useFocusEffect(
    useCallback(() => {
      loadPieces().then(setPieces);

      if (editId) {
        // fill the form with the outfit being edited
        loadOutfits().then((outfits) => {
          const o = outfits.find((x) => x.id === editId);
          if (!o) return;
          setName(o.name);
          setDate(o.date);
          setTime(o.time ?? null);
          setSelectedIds(o.itemIds);
          setError("");
        });
        wasEditing.current = true;
      } else if (wasEditing.current) {
        // came back to plan a new look after editing: start blank
        resetForm();
        wasEditing.current = false;
      }

      // when leaving, drop the id so the next visit isn't stuck in edit mode
      return () => navigation.setParams({ id: undefined } as never);
    }, [editId, navigation])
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
      AccessibilityInfo.announceForAccessibility("add an event name and at least one piece");
      return;
    }
    const outfits = await loadOutfits();
    const fields = { name: name.trim(), date, time: time ?? undefined, itemIds: selectedIds };
    if (editId) {
      await saveOutfits(outfits.map((o) => (o.id === editId ? { ...o, ...fields } : o)));
    } else {
      await saveOutfits([...outfits, { id: Date.now().toString(), ...fields }]);
    }
    resetForm();
    if (editId) router.back();
    else router.push("/looks");
  }

  return (
    <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* top bar */}
      <View style={styles.planTopBar}>
        <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Go back">
          <Ionicons name="arrow-back" size={28} color={colors.accent} />
        </Pressable>
        <Text style={styles.smallText} accessibilityRole="header">{editId ? "EDIT LOOK" : "PLAN LOOK"}</Text>
        {/* decorative only, so screen readers skip it */}
        <Ionicons
          name="ellipsis-horizontal"
          size={24}
          color={colors.accent}
          accessibilityElementsHidden
          importantForAccessibility="no"
        />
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
            accessibilityLabel="event name, required"
            placeholder="enter a name"
            placeholderTextColor="#555"
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.fieldLabel}>DATE</Text>
          <View style={styles.dateRow}>
            <Pressable onPress={() => setDate(shiftDate(date, -1))} accessibilityRole="button" accessibilityLabel="Previous day">
              <Ionicons name="chevron-back" size={18} />
            </Pressable>
            <Text style={styles.fieldValue}>{prettyDate(date)}</Text>
            <Pressable onPress={() => setDate(shiftDate(date, 1))} accessibilityRole="button" accessibilityLabel="Next day">
              <Ionicons name="chevron-forward" size={18} />
            </Pressable>
          </View>
        </View>
      </View>

      {/* time (optional) */}
      <Text style={styles.fieldLabel}>TIME</Text>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
        <Pressable
          style={[styles.dropdown, { gap: 6 }]}
          onPress={openTimePicker}
          accessibilityRole="button"
          accessibilityLabel={time ? `Change time, ${formatTime(time)}` : "Add a time"}
        >
          <Ionicons name="time-outline" size={18} />
          <Text style={styles.fieldValue}>{time ? formatTime(time) : "add a time"}</Text>
        </Pressable>
        {time && (
          <Pressable onPress={() => setTime(null)} hitSlop={8} accessibilityRole="button" accessibilityLabel="Remove time">
            <Ionicons name="close-circle-outline" size={22} />
          </Pressable>
        )}
      </View>

      {/* clock wheel sheet: nothing changes until "select" */}
      <Modal
        visible={timePickerOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setTimePickerOpen(false)}
      >
        {/* accessible={false} so VoiceOver can reach the wheel and buttons inside */}
        <Pressable
          style={styles.sheetOverlay}
          onPress={() => setTimePickerOpen(false)}
          accessible={false}
        >
          <Pressable
            style={styles.sheet}
            accessible={false}
            onAccessibilityEscape={() => setTimePickerOpen(false)}
          >
            <View style={styles.sheetGrabber} />
            <Text style={styles.headerText} accessibilityRole="header">pick a time</Text>
            <DateTimePicker
              mode="time"
              display="spinner"
              value={timeToDate(draftTime)}
              minuteInterval={5}
              onChange={(_, d) => d && setDraftTime(dateToTime(d))}
              themeVariant="light"
              textColor={colors.accent}
              style={styles.timeWheel}
            />
            <View style={styles.timeSheetButtons}>
              <Pressable
                onPress={() => setTimePickerOpen(false)}
                style={({ pressed }) => [styles.wornButton, styles.timeSheetCancel, pressed && styles.pressed]}
                accessibilityRole="button"
              >
                <Text style={styles.wornButtonText}>cancel</Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  setTime(draftTime);
                  setTimePickerOpen(false);
                }}
                style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
                accessibilityRole="button"
              >
                <Text style={styles.buttonText}>select</Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* chosen pieces */}
      <View style={styles.planBoard}>
        {selected.length === 0 ? (
          <Text style={styles.smallText}>no pieces yet</Text>
        ) : (
          selected.map((p) => (
            <Pressable key={p.id} onPress={() => toggle(p.id)} accessibilityRole="button" accessibilityLabel={`Remove ${p.name}`}>
              <Image source={{ uri: p.photoUri }} style={styles.planTile} />
            </Pressable>
          ))
        )}
      </View>

      {/* add a piece */}
      <Pressable
        style={styles.addPieceBox}
        onPress={() => setPickerOpen(true)}
        accessibilityRole="button"
        accessibilityLabel="add a piece"
      >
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
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>{editId ? "save changes" : "save outfit"}</Text>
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
            <Text style={styles.headerText} accessibilityRole="header">pick pieces</Text>
            <Pressable onPress={() => setPickerOpen(false)} accessibilityRole="button">
              <Text style={styles.fieldValue}>done</Text>
            </Pressable>
          </View>

          <View style={[styles.grid, { marginTop: 16 }]}>
            {pieces.map((p) => {
              const on = selectedIds.includes(p.id);
              return (
                <Pressable
                  key={p.id}
                  onPress={() => toggle(p.id)}
                  accessibilityRole="button"
                  accessibilityLabel={p.name}
                  accessibilityState={{ selected: on }}
                >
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