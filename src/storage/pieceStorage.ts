import AsyncStorage  from "@react-native-async-storage/async-storage";

export type Category = "top" | "bottom" | "outerwear" |  "shoes" | "accessory";

export type ClothingItem = {
    id: string;
    name: string;
    category: Category;
    photoUri: string;
    lastWorn: string;
    timesUsed: number;
    tags: string[];
    favorite: boolean;
    cost?: number;
    addedOn: string;
};

const KEY = "pieces";

export async function loadPieces(): Promise<ClothingItem[]> {
  const json = await AsyncStorage.getItem(KEY);   // get the saved text
  return json ? JSON.parse(json) : [];            // turn it back into an array, or [] if empty
}

export async function savePieces(pieces: ClothingItem[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(pieces));  // turn the array into text and save it
}