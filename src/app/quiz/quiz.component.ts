import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { QuestionComponent } from '../question/question.component';
import { ResultComponent } from '../result/result.component';
import { PREGUNTAS, Partida } from '../pregunta';

// QuizComponent: controla el test (pregunta actual, puntos, siguiente...)
@Component({
  selector: 'app-quiz',
  imports: [FormsModule, QuestionComponent, ResultComponent],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.css',
})
export class QuizComponent {
  preguntas = PREGUNTAS;

  // Formulario: nombre del jugador, enlazado con [(ngModel)] (campo controlado)
  nombre = '';
  errorNombre = signal('');
  empezado = signal(false);

  // signal(): estado que al cambiar actualiza la pantalla
  indice = signal(0); // número de la pregunta en la que vamos
  puntos = signal(0); // respuestas acertadas
  elegida = signal<number | null>(null); // respuesta elegida en la pregunta actual

  // Ranking con las partidas guardadas en localStorage
  ranking = signal<Partida[]>([]);
  errorGuardar = signal('');

  // El test ha terminado cuando ya hemos pasado la última pregunta
  terminado = computed(() => this.indice() >= this.preguntas.length);

  constructor() {
    // Al crear el componente cargamos el ranking guardado
    this.cargarRanking();
  }

  // Comprueba el formulario y empieza el test
  empezar() {
    // Validación: el nombre es obligatorio y con al menos 2 letras
    if (this.nombre.trim().length < 2) {
      this.errorNombre.set('Escribe tu nombre (mínimo 2 letras)');
      return;
    }
    this.errorNombre.set('');
    this.empezado.set(true);
  }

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
    // Si era la última, guardamos la partida
    if (this.terminado()) {
      this.guardarPartida();
    }
  }

  // Deja todo como al principio para volver a jugar
  reiniciar() {
    this.indice.set(0);
    this.puntos.set(0);
    this.elegida.set(null);
    this.empezado.set(false);
  }

  // Lee el ranking de localStorage
  cargarRanking() {
    try {
      const datos = localStorage.getItem('ranking');
      this.ranking.set(datos ? JSON.parse(datos) : []);
    } catch {
      this.errorGuardar.set('No se ha podido cargar el ranking');
    }
  }

  // Añade la partida al ranking, lo ordena y lo guarda en localStorage
  guardarPartida() {
    const partida: Partida = { id: Date.now(), nombre: this.nombre.trim(), puntos: this.puntos() };
    // Ordenamos de más puntos a menos y nos quedamos con los 5 mejores
    const nuevo = [...this.ranking(), partida].sort((a, b) => b.puntos - a.puntos).slice(0, 5);
    this.ranking.set(nuevo);
    try {
      localStorage.setItem('ranking', JSON.stringify(nuevo));
    } catch {
      this.errorGuardar.set('No se ha podido guardar la partida');
    }
  }
}
