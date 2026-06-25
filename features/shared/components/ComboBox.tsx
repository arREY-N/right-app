import { GlobalComponentStyles, GlobalFontStyles } from "@/constants/GlobalStyles";
import { Border, Spacing } from "@/constants/Sizes";
import { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

interface ComboBoxProps {
    options: string[];
    onValueChange: (value: string) => void;
    label: string;
}

export const ComboBox = ({ label, options, onValueChange }: ComboBoxProps) => {
    const [inputValue, setInputValue] = useState<string>('');
    const [isDropdownVisible, setIsDropdownVisible] = useState(false);
    const [filteredOptions, setFilteredOptions] = useState<string[]>([]);

    const handleTextChange = (text: string) => {
        setInputValue(text);
        onValueChange(text);

        if(text.trim() === '') {
            setFilteredOptions([]);
            setIsDropdownVisible(false);
        } else {
            const filtered = options.filter(option => 
                option.toLowerCase().includes(text.toLowerCase())
            );
            setFilteredOptions(filtered);
            setIsDropdownVisible(filtered.length > 0);
        }
    }

    const handleSelectOption = (option: string) => {
        setInputValue(option);
        onValueChange(option);
        setIsDropdownVisible(false);
    }

    return(
        <View>
            <Text style={GlobalFontStyles.label}>{label}</Text>
            <TextInput
                style={GlobalComponentStyles.boxBorder}
                value={inputValue}
                onChangeText={handleTextChange}
                placeholder="Select an option"
                onFocus={() => {
                    if(inputValue?.trim() !== '') {
                        setIsDropdownVisible(true);
                    }
                }}
                onBlur={() => setTimeout(() => setIsDropdownVisible(false), 200)}
            />

            { isDropdownVisible && (
                <View style={styles.dropDownOption}>
                    <FlatList
                        data={filteredOptions}
                        keyExtractor={(item) => item}
                        renderItem={({ item }) => (
                            <TouchableOpacity 
                                onPress={() => handleSelectOption(item)} 
                                style={GlobalComponentStyles.dropdownOption}
                            >
                                <Text>{item}</Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            )}
        </View>
    )
} 

const styles = StyleSheet.create({
    dropDownOption: {
        borderRadius: Border.radius,
        marginVertical: Spacing.S,
        borderWidth: 1,
        borderColor: '#ccc',
        padding: Spacing.M,
    }
});