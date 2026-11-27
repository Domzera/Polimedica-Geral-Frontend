import { Component, signal } from '@angular/core';
import { ButonComponent } from './components/buton-component/buton-component';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet , ButonComponent, RouterLink, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Polimedica_Loja');
}
