import { CurrencyPipe } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-vendas-individual',
  styleUrl: './vendas-individual.css',
  templateUrl: './vendas-individual.html',
})
export class VendasIndividual {
  @Input() valor: number = 0;
  @Input() quantidade: number = 0;
}
