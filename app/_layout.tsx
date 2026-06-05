import { Text, View } from 'react-native';

export const unstable_settings = {
	initialRouteName: '(tabs)',
};

export default function RootLayout() {
	return <RootLayoutNav />;
}

function RootLayoutNav() {
	return (
		<View>
			<Text>RootLayoutNav</Text>
		</View>
	);
}
