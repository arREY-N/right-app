import { Platform, useWindowDimensions } from "react-native";

export const useResponsive = () => {
    const { width } = useWindowDimensions();
 
    const platform = Platform.OS ? 'web' : 'mobile';
    const isMobile = width < 768;
    const isTablet = width >= 768 && width < 1024;
    const isDesktop = width >= 1024;

    return {
        width,
        platform,
        isMobile,
        isTablet,
        isDesktop
    }
}