import { Component, input, output } from '@angular/core';
import { Pregunta } from '../pregunta';

// QuestionComponent: enseña una pregunta y sus 4 respuestas
@Component({
  selector: 'app-question',
  templateUrl: './question.component.html',
  styleUrl: './question.component.css',
})
export class QuestionComponent {
  // input(): datos que llegan del padre (QuizComponent)
  pregunta = input.required<Pregunta>();
  // Respuesta que ha elegido el usuario (null si todavía no ha elegido)
  elegida = input<number | null>(null);

  // output(): evento para avisar al padre de qué respuesta se ha pulsado
  responder = output<number>();

  // Se ejecuta al pulsar una respuesta
  elegir(indice: number) {
    // Si ya había elegido una, no dejamos cambiarla
    if (this.elegida() !== null) {
      return;
    }
    this.responder.emit(indice);
  }
}
