import { useEffect, useState } from "react";
import { View, Text, Image, Pressable } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../styles/styles";
import { loadPieces, ClothingItem } from "../storage/pieceStorage";

export default function PieceDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [piece, setPiece] = useState<ClothingItem | null>(null);

  useEffect(() => {
    loadPieces().then((pieces) => {
      setPiece(pieces.find((p) => p.id === id) ?? null);
    });
  }, [id]);

  if (!piece) return <View style={styles.body}><Text>loading...</Text></View>;

  return (
    <View style={styles.body}>
      <Pressable onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} />
      </Pressable>

      <Image source={{ uri: piece.photoUri }} style={{ width: "100%", height: 300 }} />
      <Text style={styles.headerText}>{piece.name}</Text>
      <Text style={styles.smallText}>{piece.category}</Text>
    </View>
  );
}