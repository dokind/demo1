export type Flashcard = {
  word: string;
  translation: string;
  example: string;
};

export const flashcards: Flashcard[] = [
  { word: "Hello", translation: "Hola", example: "Hello, how are you?" },
  { word: "Thank you", translation: "Gracias", example: "Thank you for your help." },
  { word: "Goodbye", translation: "Adiós", example: "Goodbye, see you tomorrow." },
  { word: "Please", translation: "Por favor", example: "Please pass the salt." },
  { word: "Friend", translation: "Amigo", example: "She is my best friend." },
  { word: "Water", translation: "Agua", example: "Can I have some water?" },
  { word: "Book", translation: "Libro", example: "I am reading a book." },
  { word: "House", translation: "Casa", example: "Welcome to my house." },
  { word: "Love", translation: "Amor", example: "Love conquers all." },
  { word: "Cat", translation: "Gato", example: "The cat is sleeping." },
];
