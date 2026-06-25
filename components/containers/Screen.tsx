import { useResponsive } from "@/hooks/useResponsive";
import React from "react";
import { ScrollView, StyleSheet } from "react-native";

interface ScreenProps {
    children: React.ReactNode;
}

export const Screen = ({ children }: ScreenProps) => {
    const { isMobile, width } = useResponsive();

    const horizontalMargin = isMobile ? 8 : (0.25 * width);

    return (
        <ScrollView 
            style={styles.scrollView}
            contentContainerStyle={[
                styles.contentContainer, 
                { paddingHorizontal: horizontalMargin }
            ]}
        >
            {children}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
        backgroundColor: "#fff",
    },
    contentContainer: {
        flexGrow: 1, 
    },
});