import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f7',
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 20,
  },

  hangmanContainer: {
    alignItems: 'center',
    marginVertical: 15,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  hangmanText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#e74c3c',
    marginBottom: 10,
  },

  hangmanImageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 150,
    minWidth: 150,
  },

  hangmanImage: {
    width: 140,
    height: 140,
  },

  hangmanPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 140,
    minWidth: 140,
    backgroundColor: '#ecf0f1',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#bdc3c7',
    borderStyle: 'dashed',
  },

  placeholderText: {
    fontSize: 16,
    color: '#7f8c8d',
    fontStyle: 'italic',
  },

  wordDisplayContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginVertical: 15,
    paddingHorizontal: 10,
  },

  letterContainer: {
    margin: 3,
    minWidth: 35,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: '#3498db',
  },

  letterText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    textTransform: 'uppercase',
  },

  guessedContainer: {
    marginVertical: 10,
  },

  lettersSection: {
    marginVertical: 8,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 5,
  },

  lettersRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },

  guessedLetter: {
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 6,
    paddingVertical: 3,
    margin: 2,
    borderRadius: 4,
  },

  correctLetter: {
    backgroundColor: '#2ecc71',
    color: '#fff',
  },

  wrongLetter: {
    backgroundColor: '#e74c3c',
    color: '#fff',
  },

  restartButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 15,
    marginBottom: 10,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },

  restartButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContent: {
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    maxWidth: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },

  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },

  modalSubtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 15,
  },

  wordReveal: {
    fontWeight: 'bold',
    color: '#3498db',
    fontSize: 18,
  },

  modalText: {
    fontSize: 14,
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 20,
  },

  modalButtons: {
    flexDirection: 'row',
    gap: 10,
  },

  modalButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },

  modalButtonSecondary: {
    backgroundColor: '#95a5a6',
  },

  modalButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },

  modalButtonTextSecondary: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
