import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import { PerformanceList } from '../modules/sportsPerformance/screens/PerformanceList';
import { PerformanceForm } from '../modules/sportsPerformance/screens/PerformanceForm';

export type SportsPerformanceStackParamList = {
  PerformanceList: undefined;
  PerformanceForm: { performanceId?: string };
};

const Stack = createNativeStackNavigator<SportsPerformanceStackParamList>();

export function AppNavigator() {
  const { t } = useTranslation();

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="PerformanceList"
          component={PerformanceList}
          options={{ title: t('navigation.performanceList') }}
        />
        <Stack.Screen
          name="PerformanceForm"
          component={PerformanceForm}
          options={({ route }) => ({
            title: route.params?.performanceId
              ? t('navigation.editPerformance')
              : t('navigation.addPerformance'),
            headerBackTitle: t('navigation.back'),
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
