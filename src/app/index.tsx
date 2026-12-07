import { Text, View, Pressable, Image } from "react-native";
import { styles } from "../styles/styles";
import { useState, useEffect } from "react";
import { loadOutfits, Outfit} from "../storage/outfitStorage";
import {colors} from "../styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Button from "../components/Button"



  export default function Index() {
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const router = useRouter();
  

  useEffect(() => {
    loadOutfits().then(setOutfits);
  }, []);

  const nextOutfit = outfits[0];

  return (
    <View style={styles.body}>

      <View style={styles.mainPageHeader}>
        <Text style={styles.brandText}>hotspot</Text>
      </View>

      <View style={styles.divider}/>


      {nextOutfit? (

        <View>
          <Text> NEXT UP </Text>
          <Text>{nextOutfit.name}</Text>
          <Text>{nextOutfit.date}</Text>
        </View>
      ) : (
        <View style={styles.outfitFrame}>
          <Text style={styles.headerText}>no upcoming outfits planned</Text>
          <Button label="plan an outfit" onPress={() => router.push("/closet")} />
        </View>
      )}


      <View style={styles.divider}/>


      <View style={styles.statsRowFrame}>

        <View style={styles.singleStatFrame}>
          <Text style={styles.focusText}>0</Text>
          <Text style={styles.smallText}>PIECES</Text>
        </View>

        <View style={styles.singleStatFrame}>
          <Text style={styles.focusText}>0</Text>
          <Text style={styles.smallText}>WORN THIS MONTH</Text>
        </View>

        <View style={styles.singleStatFrame}>
          <Text style={styles.focusText}>0</Text>
          <Text style={styles.smallText}>BOUGHT THIS MONTH</Text>
        </View>

      </View>
      
    </View>

  );
}
