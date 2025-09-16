import React from 'react';
import { TouchableOpacity, Text, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from './styles';

interface FloatingButtonProps {
  title: string;
  onPress: () => void;
}

export const FloatingButton: React.FC<FloatingButtonProps> = ({
  title,
  onPress,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <TouchableOpacity
      style={[
        styles.floatingButton,
        { bottom: insets.bottom + (Platform.OS === 'ios' ? 34 : 16) },
      ]}
      onPress={onPress}
    >
      <Text style={styles.floatingButtonText}>{title}</Text>
    </TouchableOpacity>
  );
};
