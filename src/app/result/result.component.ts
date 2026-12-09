import { Component, computed, input, output } from '@angular/core';
import { Partida } from '../pregunta';

// ResultComponent: enseña la puntuación final y el ranking
@Component({
  selector: 'app-result',
  templateUrl: './result.component.html',
  styleUrl: './result.component.css',
})
export class ResultComponent {
  // Datos que le pasa QuizComponent
  nombre = input('');
  puntos = input.required<number>();
  total = input.required<number>();
  ranking = input<Partida[]>([]);

  // Evento para avisar al padre de que quiere volver a empezar
  reiniciar = output<void>();

  // computed(): porcentaje de aciertos, se calcula a partir de los inputs
  porcentaje = computed(() => Math.round((this.puntos() / this.total()) * 100));

  // Mensaje según la nota
  mensaje = computed(() => {
    if (this.porcentaje() === 100) return '¡Perfecto! Lo sabes todo 🏆';
    if (this.porcentaje() >= 50) return '¡Bien hecho! Has aprobado 👍';
    return 'Tienes que repasar un poco más 📚';
  });
}
