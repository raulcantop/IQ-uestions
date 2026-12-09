import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { QuizComponent } from './quiz/quiz.component';

// Componente principal: junta la cabecera y el test
@Component({
  selector: 'app-root',
  imports: [HeaderComponent, QuizComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
