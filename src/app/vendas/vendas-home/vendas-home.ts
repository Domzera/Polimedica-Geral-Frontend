import { DatePipe } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit, Service } from '@angular/core';
import { VendasTabelaHome } from '../components/vendas-tabela-home/vendas-tabela-home';
import { RouterLink } from '@angular/router';
import { ButonComponent } from '../../components/buton-component/buton-component';
import { VendasInterface } from '../interface/vendas-interface';
import { VendasService } from '../../services/vendas-service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [DatePipe, VendasTabelaHome, RouterLink, ButonComponent, ReactiveFormsModule],
  selector: 'app-vendas-home',
  styleUrl: './vendas-home.css',
  templateUrl: './vendas-home.html',
})
export class VendasHome implements OnInit {
  private readonly Service = inject(VendasService);

  fechamento: VendasInterface[] = []; // Garanta que a variável existe
  dataSelecionada: Date | string = new Date(); // Para exibir no <h2>

  date = new FormGroup({
    dataSelecionada: new FormControl<string | null>(null)
  });

  constructor(
    private _cdr: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    // 1. Faz a busca inicial ao abrir a tela
    this.buscaVendas(new Date());

    // 2. Escuta toda vez que o usuário mudar o mês no input
    this.date.get('dataSelecionada')?.valueChanges.subscribe((novaData) => {
      if (novaData) {
        this.dataSelecionada = novaData; // Atualiza o título <h2>
        this.buscaVendas(novaData);      // Busca os novos dados na API
      }
    });
  }

  buscaVendas(dataSelecionada: Date | string) {
    this.Service.getVendas(dataSelecionada).subscribe({
      next: (result) => {
        this.fechamento = result.dados; // Atualiza a variável com os dados retornados
        console.log('Vendas encontradas:', result.dados);
        this._cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao buscar vendas:', erro);
      }
    });
  }
}
