import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '@app/navigation/routes';
import { mockIdeas } from '@entities/idea';
import { colors } from '@shared/theme';
import { AppText, Card, Screen } from '@shared/ui';

type DetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'Details'>;

export function DetailsScreen({ route }: DetailsScreenProps) {
  const idea = mockIdeas.find((item) => item.id === route.params.ideaId);

  return (
    <Screen>
      <Card>
        <AppText variant="subtitle">{idea?.title ?? 'Idea not found'}</AppText>
        <AppText color={colors.textMuted}>
          {idea?.description ?? 'This idea is missing from the local mock collection.'}
        </AppText>
        {idea ? <AppText color={colors.success}>Status: {idea.status}</AppText> : null}
      </Card>
    </Screen>
  );
}
