import { Text, View, Pressable, Image } from "react-native";
import { styles } from "../styles/styles";
import { useState } from "react";
import { Link } from "expo-router";


export default function Index() {
  return (
    <View style={styles.body}>

      <View style={styles.mainPageHeader}>
        <Text style={styles.brandText}>hotspot</Text>
      </View>

      <View style={styles.divider}/>

      <Text>Edit src/app/index.tsx to edit this screen.</Text>
      
    </View>

  );
}
