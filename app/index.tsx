import React, { useState, useEffect } from 'react';
import { Image, Modal, Pressable, ScrollView, Text, View } from 'react-native';

import Keyboard from '@/components/keyboard/Keyboard';
import { getRandomWord } from '@/utils/getRandomWord';
import { styles } from './styles';

const HangmanDisplay = ({ wrongGuesses }: { wrongGuesses: number }) => {
  const getHangmanImage = () => {
    switch (wrongGuesses) {
      case 0:
        return null;
      case 1:
        return require('../assets/images/head.png');
      case 2:
        return require('../assets/images/trunk.png');
      case 3:
        return require('../assets/images/one_arm.png');
      case 4:
        return require('../assets/images/two_arms.png');
      case 5:
        return require('../assets/images/one_leg.png');
      case 6:
        return require('../assets/images/two_legs.png');
      default:
        return require('../assets/images/two_legs.png');
    }
  };

  const currentImage = getHangmanImage();

  return (
    <View style={styles.hangmanContainer}>
      <Text style={styles.hangmanText}>Erros: {wrongGuesses}/6</Text>
      <View style={styles.hangmanImageContainer}>
        {currentImage ? (
          <Image 
            source={currentImage} 
            style={styles.hangmanImage}
            resizeMode="contain"
          />
        ) : (
          <View style={styles.hangmanPlaceholder}>
            <Text style={styles.placeholderText}>Nenhum erro ainda!</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const WordDisplay = ({ word, guessedLetters }: { word: string; guessedLetters: string[] }) => {
  return (
    <View style={styles.wordDisplayContainer}>
      {word.split('').map((letter, index) => (
        <View key={index} style={styles.letterContainer}>
          <Text style={styles.letterText}>
            {guessedLetters.includes(letter.toLowerCase()) ? letter : '_'}
          </Text>
        </View>
      ))}
    </View>
  );
};

const GuessedLetters = ({ correctLetters, wrongLetters }: { correctLetters: string[]; wrongLetters: string[] }) => {
  return (
    <View style={styles.guessedContainer}>
      {correctLetters.length > 0 && (
        <View style={styles.lettersSection}>
          <Text style={styles.sectionTitle}>Letras Corretas:</Text>
          <View style={styles.lettersRow}>
            {correctLetters.map((letter, index) => (
              <Text key={index} style={[styles.guessedLetter, styles.correctLetter]}>
                {letter.toUpperCase()}
              </Text>
            ))}
          </View>
        </View>
      )}
      {wrongLetters.length > 0 && (
        <View style={styles.lettersSection}>
          <Text style={styles.sectionTitle}>Letras Erradas:</Text>
          <View style={styles.lettersRow}>
            {wrongLetters.map((letter, index) => (
              <Text key={index} style={[styles.guessedLetter, styles.wrongLetter]}>
                {letter.toUpperCase()}
              </Text>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};

export default function Index() {
  const [currentWord, setCurrentWord] = useState<string>('');
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [wrongGuesses, setWrongGuesses] = useState<number>(0);
  const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [showModal, setShowModal] = useState<boolean>(false);

  const maxWrongGuesses = 6;

  const initializeGame = () => {
    const newWord = getRandomWord().toLowerCase();
    setCurrentWord(newWord);
    setGuessedLetters([]);
    setWrongGuesses(0);
    setGameStatus('playing');
    setShowModal(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    if (wrongGuesses >= maxWrongGuesses) {
      setGameStatus('lost');
      setShowModal(true);
    } else if (currentWord && currentWord.split('').every(letter => guessedLetters.includes(letter))) {
      setGameStatus('won');
      setShowModal(true);
    }
  }, [guessedLetters, wrongGuesses, currentWord]);

  const handleLetterGuess = (letter: string) => {
    if (gameStatus !== 'playing' || guessedLetters.includes(letter)) {
      return;
    }

    const newGuessedLetters = [...guessedLetters, letter];
    setGuessedLetters(newGuessedLetters);

    if (!currentWord.includes(letter)) {
      setWrongGuesses(prev => prev + 1);
    }
  };

  const correctLetters = guessedLetters.filter(letter => currentWord.includes(letter));
  const wrongLetters = guessedLetters.filter(letter => !currentWord.includes(letter));

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Jogo da Forca</Text>
        
        <HangmanDisplay wrongGuesses={wrongGuesses} />
        
        <WordDisplay word={currentWord} guessedLetters={guessedLetters} />
        
        <GuessedLetters correctLetters={correctLetters} wrongLetters={wrongLetters} />
        
        <Keyboard 
          onLetterPress={handleLetterGuess}
          guessedLetters={guessedLetters}
          disabled={gameStatus !== 'playing'}
        />

        <Pressable 
          style={styles.restartButton} 
          onPress={initializeGame}
        >
          <Text style={styles.restartButtonText}>Novo Jogo</Text>
        </Pressable>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={showModal}
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {gameStatus === 'won' ? '🎉 Parabéns!' : '😞 Você Perdeu!'}
            </Text>
            <Text style={styles.modalSubtitle}>
              A palavra era: <Text style={styles.wordReveal}>{currentWord.toUpperCase()}</Text>
            </Text>
            {gameStatus === 'won' && (
              <Text style={styles.modalText}>
                Você descobriu a palavra com {wrongGuesses} erro{wrongGuesses !== 1 ? 's' : ''}!
              </Text>
            )}
            {gameStatus === 'lost' && (
              <Text style={styles.modalText}>
                Tente novamente com uma nova palavra!
              </Text>
            )}
            <View style={styles.modalButtons}>
              <Pressable 
                style={styles.modalButton} 
                onPress={initializeGame}
              >
                <Text style={styles.modalButtonText}>Novo Jogo</Text>
              </Pressable>
              <Pressable 
                style={[styles.modalButton, styles.modalButtonSecondary]} 
                onPress={() => setShowModal(false)}
              >
                <Text style={styles.modalButtonTextSecondary}>Fechar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
