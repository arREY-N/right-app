import {
    ActivityIndicator,
    FlatList,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native"
import { useReportFormContext } from "../context/ReportFormContext"

/**
 * CreateReport - Pure presentation component for the Report Form
 * Consumes all state and handlers from useReportFormContext()
 * Implements the full ReportFormContract interface
 */
export const CreateReport = () => {
    const {
        isSubmitting,
        isLocationLoading,
        domainError,
        location,
        problemType,
        setProblemType,
        description,
        setDescription,
        proofImageURL,
        addImageUrl,
        removeImageUrl,
        submitReport,
    } = useReportFormContext()

    const renderLocationSection = () => {
        if (isLocationLoading) {
            return (
                <View style={styles.locationLoadingContainer}>
                    <ActivityIndicator size="large" color="#4CAF50" />
                    <Text style={styles.locationLoadingText}>
                        Validating geographic coordinates...
                    </Text>
                </View>
            )
        }

        if (location) {
            return (
                <View style={styles.verifiedLocationContainer}>
                    <View style={styles.locationBadge}>
                        <Text style={styles.locationIcon}>📍</Text>
                        <View style={styles.locationTextContainer}>
                            <Text style={styles.locationStreet}>{location.street}</Text>
                            <Text style={styles.locationDetails}>
                                {location.barangay}, {location.city}, {location.region}
                            </Text>
                        </View>
                    </View>
                </View>
            )
        }

        return null
    }

    const renderErrorBanner = () => {
        if (!domainError) return null

        return (
            <View style={styles.errorBanner}>
                <Text style={styles.errorIcon}>⚠️</Text>
                <Text style={styles.errorText}>{domainError}</Text>
            </View>
        )
    }

    const renderImageThumbnail = ({ item }: { item: string }) => (
        <View style={styles.thumbnailContainer}>
            <Image source={{ uri: item }} style={styles.thumbnail} />
            <TouchableOpacity
                style={styles.removeImageButton}
                onPress={() => removeImageUrl(item)}
                accessible={true}
                accessibilityLabel="Remove image"
            >
                <Text style={styles.removeImageIcon}>✕</Text>
            </TouchableOpacity>
        </View>
    )

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contentContainer}
            scrollEnabled={!isLocationLoading}
        >
            {/* Header */}
            <View style={styles.headerContainer}>
                <Text style={styles.headerTitle}>Report an Incident</Text>
                <Text style={styles.headerSubtitle}>
                    Help us improve by reporting issues in your area
                </Text>
            </View>

            {/* Error Banner */}
            {renderErrorBanner()}

            {/* Location Section */}
            {renderLocationSection()}

            {/* Problem Type Selector */}
            <View style={styles.formSection}>
                <Text style={styles.label}>Problem Type</Text>
                <View style={styles.comboBoxContainer}>
                    <TextInput
                        style={styles.comboBoxInput}
                        placeholder="Select or type problem type..."
                        placeholderTextColor="#999"
                        value={problemType}
                        onChangeText={setProblemType}
                        editable={!isSubmitting && !isLocationLoading}
                        underlineColorAndroid="transparent"
                        accessibilityLabel="Problem type input"
                    />
                </View>
            </View>

            {/* Description Field */}
            <View style={styles.formSection}>
                <Text style={styles.label}>Description</Text>
                <TextInput
                    style={styles.descriptionInput}
                    placeholder="Describe the problem in detail..."
                    placeholderTextColor="#999"
                    value={description}
                    onChangeText={setDescription}
                    multiline={true}
                    numberOfLines={5}
                    textAlignVertical="top"
                    editable={!isSubmitting && !isLocationLoading}
                    underlineColorAndroid="transparent"
                    accessibilityLabel="Problem description input"
                />
            </View>

            {/* Image Attachment Section */}
            <View style={styles.formSection}>
                <Text style={styles.label}>Proof Images</Text>
                <View style={styles.imagesContainer}>
                    <FlatList
                        data={proofImageURL}
                        renderItem={renderImageThumbnail}
                        keyExtractor={(item) => item}
                        horizontal={true}
                        scrollEnabled={true}
                        showsHorizontalScrollIndicator={true}
                        style={styles.thumbnailList}
                    />
                    <TouchableOpacity
                        style={styles.addImageButton}
                        onPress={addImageUrl}
                        disabled={isSubmitting || isLocationLoading}
                        accessible={true}
                        accessibilityLabel="Add image proof"
                    >
                        <Text style={styles.addImageIcon}>+</Text>
                        <Text style={styles.addImageText}>Add Image</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Submit Button */}
            <TouchableOpacity
                style={[
                    styles.submitButton,
                    (isSubmitting || isLocationLoading) && styles.submitButtonDisabled,
                ]}
                onPress={submitReport}
                disabled={isSubmitting || isLocationLoading}
                accessible={true}
                accessibilityLabel="Submit report"
                accessibilityHint={isSubmitting ? "Report is being submitted" : ""}
            >
                {isSubmitting ? (
                    <View style={styles.submitButtonContent}>
                        <ActivityIndicator size="small" color="#fff" />
                        <Text style={styles.submitButtonText}>Submitting...</Text>
                    </View>
                ) : (
                    <Text style={styles.submitButtonText}>Submit Report</Text>
                )}
            </TouchableOpacity>

            {/* Spacer */}
            <View style={styles.spacer} />
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f8f9fa",
    },
    contentContainer: {
        padding: 16,
        paddingBottom: 32,
    },
    headerContainer: {
        marginBottom: 24,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: "700",
        color: "#1a1a1a",
        marginBottom: 8,
    },
    headerSubtitle: {
        fontSize: 14,
        color: "#666",
        lineHeight: 20,
    },
    errorBanner: {
        flexDirection: "row",
        backgroundColor: "#ffebee",
        borderLeftWidth: 4,
        borderLeftColor: "#d32f2f",
        padding: 12,
        borderRadius: 8,
        marginBottom: 16,
        alignItems: "center",
    },
    errorIcon: {
        fontSize: 18,
        marginRight: 12,
    },
    errorText: {
        flex: 1,
        color: "#c62828",
        fontSize: 14,
        fontWeight: "500",
        lineHeight: 20,
    },
    locationLoadingContainer: {
        backgroundColor: "#f0f4ff",
        borderRadius: 12,
        padding: 24,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#e0e7ff",
    },
    locationLoadingText: {
        fontSize: 14,
        color: "#1e40af",
        marginTop: 12,
        fontWeight: "500",
    },
    verifiedLocationContainer: {
        marginBottom: 16,
    },
    locationBadge: {
        flexDirection: "row",
        backgroundColor: "#e8f5e9",
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: "#81c784",
        alignItems: "center",
    },
    locationIcon: {
        fontSize: 20,
        marginRight: 12,
    },
    locationTextContainer: {
        flex: 1,
    },
    locationStreet: {
        fontSize: 14,
        fontWeight: "600",
        color: "#1b5e20",
        marginBottom: 2,
    },
    locationDetails: {
        fontSize: 12,
        color: "#388e3c",
    },
    formSection: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#1a1a1a",
        marginBottom: 8,
    },
    comboBoxContainer: {
        borderWidth: 1,
        borderColor: "#e0e0e0",
        borderRadius: 8,
        backgroundColor: "#fff",
        overflow: "hidden",
    },
    comboBoxInput: {
        paddingHorizontal: 12,
        paddingVertical: 12,
        fontSize: 14,
        color: "#1a1a1a",
        outlineStyle: "none" as any,
    },
    descriptionInput: {
        borderWidth: 1,
        borderColor: "#e0e0e0",
        borderRadius: 8,
        backgroundColor: "#fff",
        paddingHorizontal: 12,
        paddingVertical: 12,
        fontSize: 14,
        color: "#1a1a1a",
        outlineStyle: "none" as any,
        minHeight: 120,
    },
    imagesContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        minHeight: 100,
    },
    thumbnailList: {
        marginRight: 8,
    },
    thumbnailContainer: {
        position: "relative",
        marginRight: 8,
    },
    thumbnail: {
        width: 80,
        height: 80,
        borderRadius: 8,
        backgroundColor: "#e0e0e0",
    },
    removeImageButton: {
        position: "absolute",
        top: -8,
        right: -8,
        backgroundColor: "#d32f2f",
        borderRadius: 16,
        width: 32,
        height: 32,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "#fff",
    },
    removeImageIcon: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },
    addImageButton: {
        borderWidth: 2,
        borderStyle: "dashed",
        borderColor: "#bdbdbd",
        borderRadius: 8,
        width: 80,
        height: 80,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fafafa",
    },
    addImageIcon: {
        fontSize: 32,
        color: "#757575",
        marginBottom: 4,
    },
    addImageText: {
        fontSize: 12,
        color: "#757575",
        fontWeight: "500",
    },
    submitButton: {
        backgroundColor: "#2196f3",
        borderRadius: 8,
        paddingVertical: 14,
        paddingHorizontal: 16,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 8,
    },
    submitButtonDisabled: {
        backgroundColor: "#bdbdbd",
        opacity: 0.7,
    },
    submitButtonContent: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    submitButtonText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#fff",
    },
    spacer: {
        height: 16,
    },
})