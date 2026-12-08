import { useCallback, useState } from "react";
import { View, Text, TextInput, Pressable, Image, ScrollView, AccessibilityInfo } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { styles } from "../styles/styles";
import { colors } from "../styles/colors";
import { loadPieces, savePieces, Category } from "../storage/pieceStorage";

const categories: Category[] = ["top", "bottom", "outerwear", "shoes", "accessory"];

export default function Add() {
  const router = useRouter();
  const [count, setCount] = useState(0);
  const [photoUri, setPhotoUri] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState<Category | null>(null);
  const [showCategories, setShowCategories] = useState(false);
  const [tags, setTags] = useState("");
  const [cost, setCost] = useState("");
  const [error, setError] = useState("");

  // get the piece number each time the page opens
  useFocusEffect(
    useCallback(() => {
      loadPieces().then((p) => setCount(p.length));
    }, [])
  );

  async function pickPhoto() {
    const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.7 });
    if (!result.canceled) setPhotoUri(result.assets[0].uri);
  }

  async function save() {
    if (!name.trim() || !category) {
      setError("please add a name and category");
      // screen readers don't notice new text on their own, so say the error out loud
      AccessibilityInfo.announceForAccessibility("please add a name and category");
      return;
    }
    const pieces = await loadPieces();
    await savePieces([
      ...pieces,
      {
        id: Date.now().toString(),
        name: name.trim(),
        category,
        photoUri,
        lastWorn: "",
        addedOn: new Date().toISOString(),
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
        cost: cost ? Number(cost) : undefined,
        timesUsed: 0,      // ← add
        favorite: false,   // ← add
      },
    ]);

    // reset the form, then go to the closet
    setPhotoUri(""); setName(""); setCategory(null); setTags(""); setCost(""); setError("");
    router.push("/closet");
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.mainYellow }}>
      <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 120 }}>
        <Text style={[styles.smallText, { textAlign: "center" }]}>PIECE NO. {count + 1}</Text>
        <View style={styles.divider} />

        <Text style={[styles.headerText, { fontSize: 32, marginBottom: 20 }]} accessibilityRole="header">
          add a piece to your closet
        </Text>

        {/* photo */}
        <Pressable
          style={styles.photoBox}
          onPress={pickPhoto}
          accessibilityRole="button"
          accessibilityLabel={photoUri ? "change image" : "add an image"}
        >
          {photoUri ? (
            <Image source={{ uri: photoUri }} style={{ width: "100%", height: "100%" }} />
          ) : (
            <Text>+ add an image</Text>
          )}
        </Pressable>

        {/* name */}
        <Text style={styles.fieldLabel}>NAME *</Text>
        <TextInput
          style={styles.fieldInput}
          value={name}
          onChangeText={setName}
          accessibilityLabel="name, required"
          placeholder="enter a name for the item"
          placeholderTextColor="#555"
        />

        {/* category */}
        <Text style={styles.fieldLabel}>CATEGORY *</Text>
        <Pressable
          style={styles.dropdown}
          onPress={() => setShowCategories(!showCategories)}
          accessibilityRole="button"
          accessibilityLabel={`category, required, ${category ?? "none chosen"}`}
          accessibilityState={{ expanded: showCategories }}
        >
          <Text style={styles.fieldValue}>{category ?? "choose category"}</Text>
          <Ionicons name={showCategories ? "chevron-up" : "chevron-down"} size={18} />
        </Pressable>
        {showCategories && (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
            {categories.map((c) => (
              <Pressable
                key={c}
                onPress={() => { setCategory(c); setShowCategories(false); }}
                style={[styles.chip, category === c && styles.chipActive]}
                accessibilityRole="button"
                accessibilityLabel={c}
                accessibilityState={{ selected: category === c }}
              >
                <Text style={[styles.chipText, category === c && styles.chipTextActive]}>{c}</Text>
              </Pressable>
            ))}
          </View>
        )}

        {/* tags */}
        <Text style={styles.fieldLabel}>ADD TAGS</Text>
        <TextInput
          style={styles.fieldInput}
          value={tags}
          onChangeText={setTags}
          accessibilityLabel="tags, separated by commas"
          placeholder="ex. summer, going out"
          placeholderTextColor="#555"
        />

        {/* cost */}
        <Text style={styles.fieldLabel}>COST</Text>
        <TextInput
          style={styles.fieldInput}
          value={cost}
          onChangeText={setCost}
          accessibilityLabel="cost in dollars"
          placeholder="$"
          placeholderTextColor="#555"
          keyboardType="decimal-pad"
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </ScrollView>

      {/* floating save button */}
      <Pressable
        onPress={save}
        style={({ pressed }) => [styles.saveButton, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel="save piece"
      >
        <Ionicons name="checkmark-circle-outline" size={26} color={colors.mainYellow} />
        <Text style={styles.buttonText}>save piece</Text>
      </Pressable>
    </View>
  );
}