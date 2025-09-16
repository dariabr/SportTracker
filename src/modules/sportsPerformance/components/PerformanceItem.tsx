import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Performance } from '../models/Performance';
import { useTranslation } from 'react-i18next';
import styles from './styles';

interface Props {
  item: Performance;
  enabledFields: string[];
  onPress: () => void;
}

export const PerformanceItem: React.FC<Props> = ({
  item,
  enabledFields,
  onPress,
}) => {
  const { t } = useTranslation();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.title}>{item.title}</Text>
          <Image
            source={require('../assets/icons/editIco.jpg')}
            style={{ width: 30, height: 30, resizeMode: 'contain' }}
          />
        </View>

        <Text style={styles.date}>
          {new Date(item.date).toLocaleDateString()}
        </Text>

        <View style={styles.metrics}>
          {enabledFields.map(f =>
            item.metrics[f] !== undefined ? (
              <Text key={f} style={styles.metric}>
                {t(`fields.${f}`)}: {item.metrics[f]}
              </Text>
            ) : null,
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};
