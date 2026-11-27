import { Component, Input } from '@angular/core';
import { iClienteApi } from '../../roteiro/interface/api-response';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-table-pesquisa',
  styleUrl: './table-pesquisa.css',
  templateUrl: './table-pesquisa.html',
})
export class TablePesquisa {
  @Input() pesquisa: iClienteApi[] = [];
}
