import AsyncStorage  from "@react-native-async-storage/async-storage";

export type Outfit = {
    id: string;
    name: string;
    date: string;
    itemIds: string[];
};

export async function loadOutfits(): Promise<Outfit[]> {
    const json = await AsyncStorage.getItem("outfits");
    return json ? JSON.parse(json) : [];
}

export async function saveOutfits(outfits: Outfit[]){
    await AsyncStorage.setItem("outfits", JSON.stringify(outfits));
}