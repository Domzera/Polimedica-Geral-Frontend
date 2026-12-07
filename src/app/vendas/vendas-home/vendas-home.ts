import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, Service } from '@angular/core';
import { VendasTabelaHome } from '../components/vendas-tabela-home/vendas-tabela-home';
import { RouterLink } from '@angular/router';
import { ButonComponent } from '../../components/buton-component/buton-component';
import { VendasInterface } from '../interface/vendas-interface';
import { VendasService } from '../../services/vendas-service';
import { ApiResponse } from '../../roteiro/interface/api-response';

@Component({
  imports: [DatePipe, VendasTabelaHome, RouterLink, ButonComponent],
  selector: 'app-vendas-home',
  styleUrl: './vendas-home.css',
  templateUrl: './vendas-home.html',
})
export class VendasHome implements OnInit {
  private readonly Service = inject(VendasService);

  dataSelecionada: Date = new Date();//Data inicial

  fechamento: VendasInterface[] = [];

  ngOnInit(): void {
    this.buscaVendas(this.dataSelecionada);
  }
  buscaVendas(dataSelecionada: Date) {
    this.Service.getVendas(dataSelecionada).subscribe({
      next: (result) => {
        this.fechamento = result.value;
      },
      error: (erro) => {
        console.error('Erro ao buscar vendas:', erro);
      }
    });
  }
}
