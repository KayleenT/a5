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
    favorite: boolean[];
};