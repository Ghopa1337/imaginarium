import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { DetailsScreen } from '@screens/details';
import { HomeScreen } from '@screens/home';
import { colors } from '@shared/theme';

import { RootStackParamList, routes } from './routes';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={routes.home}
        screenOptions={{
          contentStyle: { backgroundColor: colors.background },
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.background },
          headerTitleStyle: { color: colors.text }
        }}
      >
        <Stack.Screen
          name={routes.home}
          component={HomeScreen}
          options={{ title: 'Imaginarium' }}
        />
        <Stack.Screen
          name={routes.details}
          component={DetailsScreen}
          options={{ title: 'Idea' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
