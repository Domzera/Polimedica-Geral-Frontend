import { Component } from '@angular/core';
import { VendasIndividual } from '../vendas-individual/vendas-individual';

@Component({
  imports: [VendasIndividual],
  selector: 'app-vendas-tabela-home',
  styleUrl: './vendas-tabela-home.css',
  templateUrl: './vendas-tabela-home.html',
})
export class VendasTabelaHome {
nome: string = 'Vendedora';
}
