import { useCallback, useState } from "react";
import { Image, Text, View } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { styles } from "../styles/styles";
import { loadOutfits, Outfit, isWorn, compareOutfits } from "../storage/outfitStorage";
import { loadPieces, ClothingItem } from "../storage/pieceStorage";
import Button from "../components/Button";
import OutfitCard from "../components/OutfitCard";

export default function Index() {
  const router = useRouter();
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [pieces, setPieces] = useState<ClothingItem[]>([]);

  const reload = useCallback(() => {
    loadOutfits().then(setOutfits);
    loadPieces().then(setPieces);
  }, []);

  useFocusEffect(reload);

  const today = new Date().toLocaleDateString("en-CA");
  // soonest outfit not yet worn (by date, then time)
  const nextOutfit = outfits.filter((o) => !isWorn(o, today)).sort(compareOutfits)[0];

  const thisMonth = today.slice(0, 7); // e.g. "2026-12"

  const boughtThisMonth = pieces.filter((p) => p.addedOn.startsWith(thisMonth)).length;

  // each piece counts once, even if it was in several past outfits this month
  const wornThisMonth = new Set(
    outfits
      .filter((o) => o.date.startsWith(thisMonth) && isWorn(o, today))
      .flatMap((o) => o.itemIds)
  ).size;

  function daysSince(isoDate: string) {
    const ms =
      new Date(today + "T00:00:00").getTime() -
      new Date(isoDate.slice(0, 10) + "T00:00:00").getTime();
    return Math.floor(ms / 86400000);
  }

  // last time each piece was in a worn outfit
  const lastWornById: Record<string, string> = {};
  outfits
    .filter((o) => isWorn(o, today))
    .forEach((o) =>
      o.itemIds.forEach((id) => {
        if (!lastWornById[id] || o.date > lastWornById[id]) lastWornById[id] = o.date;
      })
    );

  const rediscover = pieces
    .map((p) => {
      const worn = lastWornById[p.id];
      return { piece: p, worn: !!worn, days: daysSince(worn ?? p.addedOn) };
    })
    .filter((r) => r.days >= 14) // only nudge after 2 weeks
    .sort((a, b) => b.days - a.days)[0];

  return (
    <View style={styles.body}>

      <View style={styles.mainPageHeader}>
        <Text style={styles.brandText} accessibilityRole="header">hotspot</Text>
      </View>

      <View style={styles.divider}/>


      {nextOutfit ? (
        <View style={{ marginBottom: 20 }}>
          <Text style={styles.smallText} accessibilityRole="header">NEXT UP</Text>
          <OutfitCard outfit={nextOutfit} pieces={pieces} onChange={reload} />
        </View>
      ) : (
        <View style={styles.outfitFrame}>
          <Text style={styles.headerText}>no upcoming outfits planned</Text>
          <Button label="plan an outfit" onPress={() => router.push("/plan")} />
        </View>
      )}

      {rediscover && (
        <>
          {/* OutfitCard already draws its own bottom line */}
          {!nextOutfit && <View style={styles.divider} />}
          <Text style={styles.smallText} accessibilityRole="header">REDISCOVER</Text>
          {/* read the photo + both lines as one sentence */}
          <View
            style={styles.rediscoverRow}
            accessible
            accessibilityLabel={`your ${rediscover.piece.name} misses you. ${
              rediscover.worn
                ? `last worn ${rediscover.days} days ago`
                : `added ${rediscover.days} days ago, never worn`
            }`}
          >
            <Image source={{ uri: rediscover.piece.photoUri }} style={styles.rediscoverPhoto} />
            <View style={{ flex: 1 }}>
              <Text style={styles.rediscoverTitle}>your {rediscover.piece.name} misses you</Text>
              <Text style={styles.rediscoverSub}>
                {rediscover.worn
                  ? `last worn ${rediscover.days} days ago`
                  : `added ${rediscover.days} days ago, never worn`}
              </Text>
            </View>
          </View>
        </>
      )}

      {/* skip when the outfit card is directly above; it already draws a line */}
      {(rediscover || !nextOutfit) && <View style={styles.divider}/>}

      <View style={styles.statsRowFrame}>

        <View style={styles.singleStatFrame} accessible accessibilityLabel={`${pieces.length} pieces`}>
          <Text style={styles.focusText}>{pieces.length}</Text>
          <Text style={styles.smallText}>PIECES</Text>
        </View>

        <View style={styles.singleStatFrame} accessible accessibilityLabel={`${wornThisMonth} worn this month`}>
          <Text style={styles.focusText}>{wornThisMonth}</Text>
          <Text style={styles.smallText}>WORN THIS MONTH</Text>
        </View>

        <View style={styles.singleStatFrame} accessible accessibilityLabel={`${boughtThisMonth} bought this month`}>
          <Text style={styles.focusText}>{boughtThisMonth}</Text>
          <Text style={styles.smallText}>BOUGHT THIS MONTH</Text>
        </View>

      </View>

    </View>

  );
}
