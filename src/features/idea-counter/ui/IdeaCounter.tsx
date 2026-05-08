import { StyleSheet, View } from 'react-native';

import { Button, Card, AppText } from '@shared/ui';
import { colors, spacing } from '@shared/theme';

import { useIdeaCounter } from '../model/useIdeaCounter';

type IdeaCounterProps = {
  initialValue?: number;
};

export function IdeaCounter({ initialValue = 0 }: IdeaCounterProps) {
  const { count, increment, reset } = useIdeaCounter(initialValue);

  return (
    <Card>
      <View style={styles.header}>
        <AppText variant="subtitle">Ideas today</AppText>
        <AppText variant="title" color={colors.primary}>
          {count}
        </AppText>
      </View>

      <View style={styles.actions}>
        <Button onPress={increment} style={styles.action}>
          Add idea
        </Button>
        <Button variant="secondary" onPress={reset} style={styles.action}>
          Reset
        </Button>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.xs
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm
  },
  action: {
    flex: 1
  }
});
