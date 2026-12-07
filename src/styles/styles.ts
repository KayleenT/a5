import { StyleSheet } from "react-native";
import { colors } from "./colors"
export const styles = StyleSheet.create(
    {

        mainPageHeader: {
            fontSize: 20,
            alignItems: "flex-start"
        },

        brandText:{
            fontFamily: "AlteHaasBold",
            fontSize: 50
        },

        body: {
            flex: 1,
            paddingTop: "20%",
            paddingHorizontal: 20,
            backgroundColor: colors.mainYellow,
        },
        
        container: {
            flex: 1, 
            flexDirection: "column",
            padding: 20,
            backgroundColor: colors.mainYellow
        },

        title: {
            color: "#000000"
        },

        divider: {
            height: 1, 
            backgroundColor: colors.accent,
            width: "100%",
            marginVertical: 12,
        }
    }
);
