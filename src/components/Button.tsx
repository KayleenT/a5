import { Pressable, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../styles/styles";
import { colors } from "../styles/colors";

type Props = {
    label: string;
    onPress: () => void;
    showArrow?: boolean;
};

export default function Button ({ label, onPress, showArrow = true}: Props){
    return (
        <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel={label}
        >

            <Text style={styles.buttonText}>{label}</Text>
            {showArrow && (
                <Ionicons name="arrow-forward" size={20} color={colors.mainYellow} />
            )}

        </Pressable>
    );
}
