import { Component, signal } from '@angular/core';
import { RoteiroHome } from './roteiro/roteiro-home/roteiro-home';

@Component({
  imports: [ RoteiroHome],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Polimedica_Loja');
}
