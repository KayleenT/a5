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
            paddingHorizontal: 20,
            paddingTop: 0, // the divider above already adds space
            paddingBottom: 8,
            gap: 32,
        },

        singleStatFrame: {
            gap: 4,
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
        },

        grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
        marginTop: 16,
        },

        tile: {
        width: 105,
        height: 110,
        borderWidth: 1,
        borderColor: colors.accent,
        },

        closetHeaderRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        },

        searchInput: {
        borderWidth: 1,
        borderColor: colors.accent,
        borderRadius: 100,
        paddingHorizontal: 16,
        paddingVertical: 8,
        marginTop: 12,
        },

        chip: {
        borderWidth: 1.5,
        borderColor: colors.accent,
        borderRadius: 100,
        paddingHorizontal: 20,
        paddingVertical: 8,
        },
        chipActive: {
        backgroundColor: colors.accent,
        },
        chipText: {
        fontSize: 18,
        color: colors.accent,
        },
        chipTextActive: {
        color: colors.mainYellow,
        },

        sortRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginVertical: 16,
        },
        sortValue: {
        fontFamily: "AlteHaasBold",
        fontSize: 18,
        },

        outfitCard: {
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.accent,
        gap: 12,
        },
        outfitCardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        },
        outfitTile: {
        width: 90,
        height: 90,
        borderWidth: 1,
        borderColor: colors.accent,
        },
        toggleRow: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 32,
        marginBottom: 8,
        },
        toggleText: {
        fontSize: 16,
        color: colors.accent,
        },
        toggleActive: {
        fontFamily: "AlteHaasBold",
        textDecorationLine: "underline",
        },

        photoBox: {
        width: 170,
        height: 160,
        borderWidth: 1.5,
        borderStyle: "dashed",
        borderColor: colors.accent,
        backgroundColor: "#FDFFEC",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
        overflow: "hidden",
        },
        fieldLabel: {
        fontSize: 14,
        letterSpacing: 1,
        marginTop: 20,
        marginBottom: 6,
        },
        fieldInput: {
        fontFamily: "AlteHaasBold",
        fontSize: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.accent,
        paddingVertical: 4,
        width: "70%",
        },
        dropdown: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        borderBottomWidth: 1,
        borderBottomColor: colors.accent,
        paddingVertical: 4,
        alignSelf: "flex-start",
        },
        fieldValue: {
        fontFamily: "AlteHaasBold",
        fontSize: 16,
        },
        errorText: {
        color: "#B00020",
        marginTop: 16,
        },
        saveButton: {
        position: "absolute",
        right: 20,
        bottom: 20,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        backgroundColor: colors.accent,
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOpacity: 0.25,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        },

        sheetOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.35)",
        justifyContent: "flex-end",
        },
        sheet: {
        backgroundColor: colors.mainYellow,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        padding: 24,
        paddingBottom: 60,
        },
        sheetGrabber: {
        width: 90,
        height: 5,
        borderRadius: 100,
        backgroundColor: "#C5C9A8",
        alignSelf: "center",
        marginBottom: 20,
        },
        choiceCard: {
        flex: 1,
        height: 170,
        padding: 14,
        gap: 6,
        backgroundColor: "#FDFFEC",
        borderWidth: 1,
        borderColor: colors.accent,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 3 },
        },
        choiceTitle: {
        fontFamily: "AlteHaasBold",
        fontSize: 26,
        marginTop: 6,
        },
        choiceText: {
        fontSize: 13,
        },

        tileSelected: {
        borderWidth: 4,
        opacity: 0.6,
        },
        planTopBar: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        },
        timeWheel: {
        height: 180,
        alignSelf: "stretch",
        },
        timeSheetButtons: {
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
        gap: 12,
        marginTop: 12,
        },
        timeSheetCancel: {
        paddingVertical: 10,
        paddingHorizontal: 22,
        alignSelf: "auto",
        },
        dateRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        borderBottomWidth: 1,
        borderBottomColor: colors.accent,
        paddingVertical: 4,
        },
        planBoard: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 12,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: colors.accent,
        padding: 20,
        marginTop: 24,
        minHeight: 200,
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 3 },
        },
        planTile: {
        width: 90,
        height: 95,
        borderWidth: 1,
        borderColor: colors.accent,
        },
        addPieceBox: {
        borderWidth: 1.5,
        borderStyle: "dashed",
        borderColor: "#999",
        backgroundColor: "#FDFFEC",
        paddingVertical: 22,
        alignItems: "center",
        marginTop: 20,
        },

        tileCheck: {
        position: "absolute",
        top: 4,
        right: 4,
        },

        rediscoverRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
        marginTop: 12,
        marginBottom: 20,
        },
        rediscoverPhoto: {
        width: 140,
        height: 140,
        borderWidth: 1,
        borderColor: colors.accent,
        },
        rediscoverTitle: {
        fontFamily: "AlteHaasBold",
        fontSize: 18,
        },
        rediscoverSub: {
        fontSize: 13,
        marginTop: 6,
        },

        // outfit card actions
        outfitNameRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        flexShrink: 1,
        },
        wornButton: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 6,
        borderWidth: 1,
        borderColor: colors.accent,
        borderRadius: 100,
        paddingVertical: 6,
        paddingHorizontal: 14,
        backgroundColor: "#FDFFEC",
        },
        wornButtonText: {
        fontSize: 14,
        },
        outfitTime: {
        fontSize: 13,
        marginTop: 2,
        },

        // piece close-up page
        pieceTopBar: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 10,
        },
        pieceNumber: {
        fontSize: 14,
        fontWeight: "600",
        letterSpacing: 1.5,
        },
        pieceMenu: {
        position: "absolute",
        top: 36,
        right: 0,
        backgroundColor: "#FDFFEC",
        borderWidth: 1,
        borderColor: colors.accent,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 3 },
        elevation: 4,
        },
        pieceMenuItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingVertical: 12,
        paddingHorizontal: 16,
        },
        pieceMenuDelete: {
        fontSize: 15,
        color: "#C0392B",
        },
        piecePhotoBox: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: colors.accent,
        alignItems: "center",
        paddingVertical: 10,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 3 },
        },
        piecePhoto: {
        width: 140,
        height: 140,
        borderWidth: 1,
        borderColor: colors.accent,
        },
        pieceName: {
        fontFamily: "AlteHaasBold",
        fontSize: 36,
        marginTop: 24,
        },
        pieceTags: {
        fontSize: 13,
        marginTop: 6,
        },
        pieceStatsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        },
        pieceStat: {
        flex: 1,
        gap: 8,
        },
        pieceStatNumber: {
        fontFamily: "AlteHaasBold",
        fontSize: 32,
        },
        pieceStatLabel: {
        fontSize: 13,
        fontWeight: "500",
        letterSpacing: 0.8,
        },

    }
);
