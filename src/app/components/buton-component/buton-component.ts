import { Component, EventEmitter, input, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-buton-component',
  styleUrl: './buton-component.css',
  templateUrl: './buton-component.html',
})
export class ButonComponent {
    readonly intext = input<string>('');
  @Output() onClick = new EventEmitter<void>();

  dispararClique() {
    this.onClick.emit();
  }

}
