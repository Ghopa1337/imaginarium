import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, View } from 'react-native';

import { RootStackParamList, routes } from '@app/navigation/routes';
import { mockIdeas } from '@entities/idea';
import { IdeaCounter } from '@features/idea-counter';
import { colors, spacing } from '@shared/theme';
import { AppText, Button, Card, Screen } from '@shared/ui';

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: HomeScreenProps) {
  const firstIdea = mockIdeas[0];

  return (
    <Screen>
      <View style={styles.hero}>
        <AppText variant="title">Imaginarium</AppText>
        <AppText color={colors.textMuted}>
          Mobile workspace for collecting and shaping ideas.
        </AppText>
      </View>

      <IdeaCounter initialValue={mockIdeas.length} />

      <Card>
        <AppText variant="subtitle">{firstIdea.title}</AppText>
        <AppText color={colors.textMuted}>{firstIdea.description}</AppText>
        <Button onPress={() => navigation.navigate(routes.details, { ideaId: firstIdea.id })}>
          Open details
        </Button>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: spacing.sm,
    paddingVertical: spacing.lg
  }
});
