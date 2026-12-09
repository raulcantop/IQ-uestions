// Interfaz: describe cómo es una pregunta del test
export interface Pregunta {
  id: number;
  texto: string;
  respuestas: string[]; // las 4 posibles respuestas
  correcta: number; // posición de la respuesta correcta (0 a 3)
}

// Lista de preguntas del test
export const PREGUNTAS: Pregunta[] = [
  { id: 1, texto: '¿Cuál es la capital de Australia?', respuestas: ['Sídney', 'Melbourne', 'Canberra', 'Perth'], correcta: 2 },
  { id: 2, texto: '¿Cuántos planetas tiene el sistema solar?', respuestas: ['7', '8', '9', '10'], correcta: 1 },
  { id: 3, texto: '¿Quién pintó "Las Meninas"?', respuestas: ['Goya', 'Picasso', 'El Greco', 'Velázquez'], correcta: 3 },
  { id: 4, texto: '¿Cuál es el océano más grande?', respuestas: ['Pacífico', 'Atlántico', 'Índico', 'Ártico'], correcta: 0 },
  { id: 5, texto: '¿En qué año llegó el ser humano a la Luna?', respuestas: ['1965', '1969', '1972', '1980'], correcta: 1 },
  { id: 6, texto: '¿Cuál es el símbolo químico del oro?', respuestas: ['Ag', 'Go', 'Au', 'Or'], correcta: 2 },
  { id: 7, texto: '¿Cuántos lados tiene un hexágono?', respuestas: ['5', '6', '7', '8'], correcta: 1 },
  { id: 8, texto: '¿Qué idioma se habla en Brasil?', respuestas: ['Español', 'Portugués', 'Inglés', 'Francés'], correcta: 1 },
];

// Interfaz para guardar cada partida en el ranking
export interface Partida {
  id: number;
  nombre: string;
  puntos: number;
}
