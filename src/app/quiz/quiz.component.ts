import { Component, computed, signal } from '@angular/core';
import { QuestionComponent } from '../question/question.component';
import { ResultComponent } from '../result/result.component';
import { PREGUNTAS } from '../pregunta';

// QuizComponent: controla el test (pregunta actual, puntos, siguiente...)
@Component({
  selector: 'app-quiz',
  imports: [QuestionComponent, ResultComponent],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.css',
})
export class QuizComponent {
  preguntas = PREGUNTAS;

  // signal(): estado que al cambiar actualiza la pantalla
  indice = signal(0); // número de la pregunta en la que vamos
  puntos = signal(0); // respuestas acertadas
  elegida = signal<number | null>(null); // respuesta elegida en la pregunta actual

  // El test ha terminado cuando ya hemos pasado la última pregunta
  terminado = computed(() => this.indice() >= this.preguntas.length);

  // Lo llama QuestionComponent con su output (hijo -> padre)
  alResponder(respuesta: number) {
    this.elegida.set(respuesta);
    // Si acierta sumamos un punto
    if (respuesta === this.preguntas[this.indice()].correcta) {
      this.puntos.update((p) => p + 1);
    }
  }

  // Pasa a la siguiente pregunta
  siguiente() {
    this.indice.update((i) => i + 1);
    this.elegida.set(null);
  }

  // Deja todo como al principio para volver a jugar
  reiniciar() {
    this.indice.set(0);
    this.puntos.set(0);
    this.elegida.set(null);
  }
}
