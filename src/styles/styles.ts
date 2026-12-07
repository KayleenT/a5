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

        headerText:{
            fontFamily: "AlteHaasBold",
            color: colors.accent,
            fontSize: 25
        },

        smallText:{
            fontFamily: "Helvetica Neue",
            fontSize: 16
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
            marginTop: 15,
            marginBottom: 20,
        },

        outfitFrame: {
            flexDirection: "column",
            padding: 20,
            backgroundColor: colors.mainYellow,
            gap: 16
        },

        actionButton: {
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            backgroundColor: colors.accent,
            color: colors.mainYellow,
            paddingHorizontal: 35,
            paddingVertical: 10,
            borderRadius: 100,
            justifyContent: "center",
        },

        pressed: {
            opacity: 0.7,

        },

        buttonText: {
            color: colors.mainYellow,
            fontFamily: "AlteHaasBold",
            fontSize: 20

        },

        statsRowFrame: {
            flexDirection: "row",
            padding: 20,
            gap: 32,
        },

        singleStatFrame: {
            gap: 8,
            maxWidth: 100
        },

        focusText: {
            fontFamily: "AlteHaasBold",
            fontSize: 40,
        },

        addPill: {
        backgroundColor: colors.accent,
        borderRadius: 100,
        paddingHorizontal: 16,
        paddingVertical: 2,
        }


        
    }
);
