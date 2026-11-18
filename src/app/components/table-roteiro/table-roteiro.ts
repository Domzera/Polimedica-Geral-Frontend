import { Component, Input } from '@angular/core';
import { iCliente } from '../../roteiro/interface/api-response';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-table-roteiro',
  styleUrl: './table-roteiro.css',
  templateUrl: './table-roteiro.html',
})
export class TableRoteiro {
 @Input() clientes: iCliente[] = [];
}
