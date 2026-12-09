# 🧠 IQ-uestions - Test de conocimientos generales (Angular)

Web hecha con **Angular** para el trabajo por parejas de Desarrollo Web en Entorno Cliente.

## Pareja

- Raúl Canto Peno
- Antonio Jesús Cejudo Valero

## Tema

Un test (quiz) de preguntas de cultura general.

## Qué hace

- Pide el nombre del jugador antes de empezar (es obligatorio, mínimo 2 letras).
- Muestra las preguntas con cuatro posibles respuestas.
- Al seleccionar una respuesta marca en verde la correcta y en rojo si has fallado.
- Botón para pasar a la siguiente pregunta.
- Calcula los puntos y muestra el resultado al terminar.
- Guarda las 5 mejores partidas en `localStorage` (ranking).
- Botón para volver a empezar.

## Componentes

| Componente | Qué hace |
| --- | --- |
| `HeaderComponent` | Título de la web |
| `QuestionComponent` | Muestra la pregunta y sus respuestas |
| `QuizComponent` | Controla el test: formulario, preguntas, puntos y ranking |
| `ResultComponent` | Muestra la puntuación final y el ranking |

## Cómo arrancarla

```bash
npm install
ng serve
```

(o `npm start`) y abrir http://localhost:4200

## Captura de pantalla

_(Añadir aquí la captura: guardarla como `captura.png` en la raíz y poner `![Captura](captura.png)`)_
