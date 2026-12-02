import DrawerNavigator from '@/navigation/DrawerNavigator';
import { NavigationContainer, NavigationIndependentTree } from '@react-navigation/native';

export default function App() {
    return (
        <NavigationIndependentTree>
            <NavigationContainer>
                <DrawerNavigator></DrawerNavigator>
            </NavigationContainer>
        </NavigationIndependentTree>
        
    
    )
}