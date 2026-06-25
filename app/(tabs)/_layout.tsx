import { Screen } from '@/components/containers/Screen';
import { useResponsive } from '@/hooks/useResponsive';
import { Tabs } from 'expo-router';


export default function TabLayout() {
	const { platform } = useResponsive();

	return (
		<Screen>
			<Tabs 
				screenOptions={{ 
					headerShown: false, 
					tabBarStyle: { display: platform === 'mobile' ? 'flex' : 'none' } 
				}}
			/>
		</Screen>
	);
}
