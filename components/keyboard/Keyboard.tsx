import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";

export default function Keyboard() {
    const alphabet: string[] = [
        "A", "B", "C", "D", "E", "F", "G",
        "H", "I", "J", "K", "L", "M", "N",
        "O", "P", "Q", "R", "S", "T", "U",
        "V", "W", "X", "Y", "Z"
    ];

    return (
        <View style={styles.container}>
            {alphabet.map((letter) => (
                <TouchableOpacity key={letter} style={styles.buttons}>
                    <Text>{letter}</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
}