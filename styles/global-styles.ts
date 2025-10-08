import { Colors } from "@/constants/Colors";
import { StyleSheet } from "react-native";

export const GlobalStyles = StyleSheet.create({
    background: {
        backgroundColor: Colors.background,
        flex: 1,
    },
    calculatorContainer: {
        flex: 1,
        justifyContent: "flex-end",
        paddingBottom: 20
    },
    mainResult: {
        color: Colors.textPrimary,
        fontSize: 70,
        fontWeight: "400",
        textAlign: "right"
    },
    subResult: {
        color: Colors.textSecondary,
        fontSize: 40,
        fontWeight: "300",
        textAlign: "right"
    },
    containerResult: {
        paddingHorizontal: 30,
        paddingBottom: 20,
    },
    containerButtonRow: {
        flexDirection: "row",
        justifyContent: "center",
        marginBottom: 20,
        gap: 20
    },
    button: {
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 10,
        width: 80,
        height: 80,
        borderRadius: 100,
        backgroundColor: Colors.lightGray
    },
    buttonText: {
        fontWeight: "300",
        color: Colors.textPrimary,
        fontSize: 30,
        padding: 10,
        textAlign: "center"
    }
})