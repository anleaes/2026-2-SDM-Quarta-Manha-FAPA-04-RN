import { DrawerScreenProps } from '@react-navigation/drawer';
import { Text, View } from 'react-native';
import { DrawerParamList } from '../src/navigation/DrawerNavigator';

type Props = DrawerScreenProps<DrawerParamList, 'Home'>;

const HomeScreen = ({ navigation }: Props) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Tela Inicial</Text>
  </View>
);

export default HomeScreen;