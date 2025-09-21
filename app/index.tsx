import { Image, Text, View } from "react-native";

import Keyboard from "@/components/keyboard/Keyboard";
import { getRandomWord } from "@/utils/getRandomWord";
import { styles } from "./styles";

export default function Index() {
  const word = getRandomWord();
  const wordLength = word.length;

  const image = require("../assets/images/one_arm.png");

  return (
    <View style={styles.container}>
      <View style={styles.wordContainer}>
        {word.length > 0 && word.split("").map((letter, index) => (
          <Text key={index}>_</Text>
        ))}
        <Image source={image} style={{ width: 100, height: 100 }} />
      </View>
        <Keyboard />

      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}