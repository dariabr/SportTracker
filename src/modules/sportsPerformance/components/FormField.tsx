import React from 'react';
import {
  View,
  Text,
  TextInput,
  Platform,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Controller } from 'react-hook-form';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTranslation } from 'react-i18next';
import styles from './styles';

interface FormFieldProps {
  name: string;
  control: any;
  labelKey: string;
  placeholderKey?: string;
  type?: 'text' | 'number' | 'date';
}

export const FormField: React.FC<FormFieldProps> = ({
  name,
  control,
  labelKey,
  placeholderKey,
  type = 'text',
}) => {
  const { t } = useTranslation();
  const [showDatePicker, setShowDatePicker] = React.useState(false);

  const handleNumberChange = (
    text: string,
    onChange: (val: number | undefined) => void,
  ) => {
    if (text.trim() === '') {
      onChange(undefined);
      return;
    }

    const num = Number(text);
    if (isNaN(num)) {
      Alert.alert(t('errors.errorTitle'), t('errors.errorInvalidNumber'));
      onChange(undefined);
    } else {
      onChange(num);
    }
  };

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <View style={styles.field}>
          <Text>{t(`formFields.${labelKey}`)}</Text>

          {type === 'date' ? (
            <>
              <TouchableOpacity
                style={[styles.input, error ? styles.inputError : null]}
                onPress={() => setShowDatePicker(true)}
              >
                <Text>
                  {value
                    ? value.toDateString()
                    : t(`formFields.placeholders.${placeholderKey}`)}
                </Text>
              </TouchableOpacity>

              {showDatePicker && (
                <DateTimePicker
                  value={value || new Date()}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={(_, selectedDate) => {
                    setShowDatePicker(false);
                    if (selectedDate) onChange(selectedDate);
                  }}
                />
              )}
            </>
          ) : (
            <TextInput
              style={[styles.input, error ? styles.inputError : null]}
              value={value !== undefined ? String(value) : ''}
              keyboardType={type === 'number' ? 'numeric' : 'default'}
              placeholder={
                placeholderKey
                  ? t(`formFields.placeholders.${placeholderKey}`)
                  : ''
              }
              onChangeText={text => {
                if (type === 'number') {
                  handleNumberChange(text, onChange);
                } else {
                  onChange(text);
                }
              }}
            />
          )}

          {error && <Text style={styles.error}>{error.message}</Text>}
        </View>
      )}
    />
  );
};
