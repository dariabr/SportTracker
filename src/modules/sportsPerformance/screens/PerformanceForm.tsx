import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { usePerformances } from '../hooks/usePerformances';
import {
  performanceSchema,
  PerformanceFormValues,
} from '../schemas/performanceSchema';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { FormField } from '../components/FormField';
import { performanceFields } from '../config/fields';
import { AppButton } from '../components/AppButton';
import styles from './styles';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

type StackParamList = {
  PerformanceList: undefined;
  PerformanceForm: { performanceId?: string };
};

export const PerformanceForm: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const route = useRoute<RouteProp<StackParamList, 'PerformanceForm'>>();
  const { performanceId } = route.params ?? {};
  const { items, add, update, config } = usePerformances();

  const performance = performanceId
    ? items.find(i => i.id === performanceId)
    : null;

  const { control, handleSubmit, reset } = useForm<PerformanceFormValues>({
    resolver: zodResolver(performanceSchema),
    defaultValues: performance
      ? { ...performance, date: new Date(performance.date) }
      : {
          title: '',
          date: new Date(),
          distance: undefined,
          duration: undefined,
          heartRate: undefined,
          notes: '',
        },
  });

  const [showDatePicker, setShowDatePicker] = useState(false);

  useEffect(() => {
    if (performance) {
      reset({ ...performance, date: new Date(performance.date) });
    } else {
      reset({
        title: '',
        date: new Date(),
        distance: undefined,
        duration: undefined,
        heartRate: undefined,
        notes: '',
      });
    }
  }, [performanceId, performance, reset]);

  const onSubmit = (values: PerformanceFormValues) => {
    const newItem = {
      id: performance?.id || Date.now().toString(),
      title: values.title,
      date: values.date.toISOString(),
      metrics: {
        distance: values.distance,
        duration: values.duration,
        heartRate: values.heartRate,
      },
    };

    if (performance) {
      update(newItem);
    } else {
      add(newItem);
    }

    navigation.goBack();
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          //contentContainerStyle={{ padding: 16 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <FormField
            name="title"
            control={control}
            labelKey="title"
            placeholderKey="title"
          />
          <FormField
            name="date"
            control={control}
            labelKey="date"
            type="date"
          />

          {performanceFields.map(field =>
            config.enabledFields.includes(field.name) ? (
              <FormField
                key={field.name}
                name={field.name}
                control={control}
                labelKey={field.name}
                placeholderKey={field.name}
                type={field.type}
              />
            ) : null,
          )}

          <AppButton
            title={performance ? t('buttons.save') : t('buttons.add')}
            onPress={handleSubmit(onSubmit)}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
