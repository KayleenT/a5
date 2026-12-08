import AsyncStorage  from "@react-native-async-storage/async-storage";

export type Outfit = {
    id: string;
    name: string;
    date: string;
    time?: string; // "HH:MM" 24-hour, optional
    itemIds: string[];
    worn?: boolean; // set by "mark worn" / "mark unworn"; unset = decide by date
};

export async function loadOutfits(): Promise<Outfit[]> {
    const json = await AsyncStorage.getItem("outfits");
    return json ? JSON.parse(json) : [];
}

export async function saveOutfits(outfits: Outfit[]){
    await AsyncStorage.setItem("outfits", JSON.stringify(outfits));
}

// sort by date, then time; outfits with no time go after timed ones that day
export function compareOutfits(a: Outfit, b: Outfit) {
    return a.date.localeCompare(b.date) || (a.time ?? "99:99").localeCompare(b.time ?? "99:99");
}

// "18:30" → "6:30 PM"
export function formatTime(time: string) {
    const [h, m] = time.split(":").map(Number);
    return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

// if it was marked worn/unworn, that wins; otherwise it's worn once its date has passed
export function isWorn(outfit: Outfit, today: string) {
    return outfit.worn ?? outfit.date < today;
}

async function setWorn(id: string, worn: boolean) {
    const outfits = await loadOutfits();
    await saveOutfits(outfits.map((o) => (o.id === id ? { ...o, worn } : o)));
}

export const markOutfitWorn = (id: string) => setWorn(id, true);
export const markOutfitUnworn = (id: string) => setWorn(id, false);

export async function deleteOutfit(id: string) {
    const outfits = await loadOutfits();
    await saveOutfits(outfits.filter((o) => o.id !== id));
}
