import { Colors } from "@/constants/Colors";
import { Border, Spacing } from "@/constants/Sizes";
import { StyleSheet } from "react-native";

export const GlobalFontStyles = StyleSheet.create({
    label: {
        marginBottom: Spacing.S,
        fontWeight: 'bold',
    }
})

export const GlobalComponentStyles = StyleSheet.create({
    boxBorder: {
        padding: Spacing.M,
        borderWidth: Border.width,
        borderColor: Colors.secondary,
        borderRadius: Border.radius,
        backgroundColor: Colors.background,
    },
    dropdownOption: {
        padding: Spacing.M,
    }
})