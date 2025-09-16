import React, { useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, Platform } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { usePerformances } from '../hooks/usePerformances';
import { useTranslation } from 'react-i18next';
import { PerformanceItem } from '../components/PerformanceItem';
import { AppButton } from '../components/AppButton';
import { FloatingButton } from '../components/FloatingButton';

type StackParamList = {
  PerformanceList: undefined;
  PerformanceForm: { performanceId?: string };
};

export const PerformanceList: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const navigation = useNavigation<StackNavigationProp<StackParamList>>();
  const { items, config } = usePerformances();

  const sortedData = config.sortBy
    ? [...items].sort((a, b) => {
        const sortBy = config.sortBy ?? '';
        const valA =
          sortBy && (a as any)[sortBy] !== undefined
            ? (a as any)[sortBy]
            : a.metrics?.[sortBy] ?? 0;
        const valB =
          sortBy && (b as any)[sortBy] !== undefined
            ? (b as any)[sortBy]
            : b.metrics?.[sortBy] ?? 0;
        return valA > valB ? 1 : -1;
      })
    : items;

  const handleAddPerformance = useCallback(() => {
    navigation.navigate({ name: 'PerformanceForm', params: {} });
  }, [navigation]);

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <FlatList
        data={sortedData}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <PerformanceItem
            item={item}
            enabledFields={config.enabledFields}
            onPress={() =>
              navigation.navigate('PerformanceForm', { performanceId: item.id })
            }
          />
        )}
      />

      <FloatingButton
        title={t('buttons.addPerformance')}
        onPress={handleAddPerformance}
      />
    </SafeAreaView>
  );
};
