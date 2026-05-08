import { AppProviders } from './src/application/providers/AppProviders';
import { RootNavigator } from './src/application/navigation/RootNavigator';

export default function App() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}
