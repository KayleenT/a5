import { Modal, View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../styles/styles";


type Props = {
  visible: boolean;
  onClose: () => void;
  onPick: (choice: "piece" | "look") => void;
};

export default function AddSheet({ visible, onClose, onPick }: Props) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      {/* tap the dark area to close */}
      {/* accessible={false}: otherwise VoiceOver treats the whole overlay as one
          button and can't reach the choices inside it */}
      <Pressable style={styles.sheetOverlay} onPress={onClose} accessible={false}>
        {/* the sheet itself; this Pressable stops taps from closing it */}
        {/* onAccessibilityEscape: VoiceOver's two-finger "scrub" gesture closes the sheet */}
        <Pressable style={styles.sheet} accessible={false} onAccessibilityEscape={onClose}>
          <View style={styles.sheetGrabber} />
          <Text style={[styles.headerText, { marginBottom: 20 }]} accessibilityRole="header">
            what are you adding?
          </Text>

          <View style={{ flexDirection: "row", gap: 16 }}>
            <Pressable
              style={({ pressed }) => [styles.choiceCard, pressed && styles.pressed]}
              onPress={() => onPick("piece")}
              accessibilityRole="button"
              accessibilityLabel="Add a piece to your closet"
            >
              <Ionicons name="shirt-outline" size={32} />
              <Text style={styles.choiceTitle}>a piece</Text>
              <Text style={styles.choiceText}>log a single piece for your closet</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [styles.choiceCard, pressed && styles.pressed]}
              onPress={() => onPick("look")}
              accessibilityRole="button"
              accessibilityLabel="Plan a look for your lookbook"
            >
              <Ionicons name="grid-outline" size={32} />
              <Text style={styles.choiceTitle}>a look</Text>
              <Text style={styles.choiceText}>save a look to your lookbook for later</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}