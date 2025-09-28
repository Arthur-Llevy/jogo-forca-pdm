import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";

interface KeyboardProps {
  onLetterPress: (letter: string) => void;
  guessedLetters: string[];
  disabled: boolean;
}

export default function Keyboard({ onLetterPress, guessedLetters, disabled }: KeyboardProps) {
  const alphabet: string[] = [
    "A", "B", "C", "D", "E", "F", "G",
    "H", "I", "J", "K", "L", "M", "N",
    "O", "P", "Q", "R", "S", "T", "U",
    "V", "W", "X", "Y", "Z"
  ];

  const handleLetterPress = (letter: string) => {
    if (disabled) return;
    onLetterPress(letter.toLowerCase());
  };

  return (
    <View style={styles.container}>
      {alphabet.map((letter) => {
        const isGuessed = guessedLetters.includes(letter.toLowerCase());
        return (
          <TouchableOpacity 
            key={letter} 
            style={[
              styles.buttons,
              isGuessed && styles.buttonDisabled,
              disabled && styles.buttonDisabled
            ]}
            onPress={() => handleLetterPress(letter)}
            disabled={isGuessed || disabled}
          >
            <Text style={[
              styles.buttonText,
              isGuessed && styles.buttonTextDisabled,
              disabled && styles.buttonTextDisabled
            ]}>
              {letter}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
