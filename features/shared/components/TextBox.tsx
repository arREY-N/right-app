import { Text, TextInput, View } from "react-native";

export interface TextBoxProps {
    placeholder: string;
    value: string;
    label: string;
    onChangeText?: (text: string) => void;
}

export const TextBox = ({ label, placeholder, value, onChangeText }: TextBoxProps) => {
    return(
        <View>
            <Text>{label}</Text>
            <TextInput
                placeholder={placeholder}
                value={value}
                onChangeText={onChangeText}
            />
        </View>
    )
}