import { CurrencyPipe, DatePipe } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { VendasTabelaHome } from '../components/vendas-tabela-home/vendas-tabela-home';
import { RouterLink } from '@angular/router';
import { ButonComponent } from '../../components/buton-component/buton-component';
import { imeta, VendasInterface } from '../interface/vendas-interface';
import { VendasService } from '../../services/vendas-service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [DatePipe, CurrencyPipe, VendasTabelaHome, RouterLink, ButonComponent, ReactiveFormsModule],
  selector: 'app-vendas-home',
  styleUrl: './vendas-home.css',
  templateUrl: './vendas-home.html',
})
export class VendasHome implements OnInit {
  private readonly Service = inject(VendasService);

  valorMeta: number = 0;
  meta: imeta[] = [];
  fechamento: VendasInterface[] = []; // Garanta que a variável existe
  dataSelecionada: Date | string = new Date(); // Para exibir no <h2>

  date = new FormGroup({
    dataSelecionada: new FormControl<string>(this.formatarParaInput(new Date()))
  });

  constructor(
    private _cdr: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    // 1. Faz a busca inicial ao abrir a tela
    const mesInicial = this.date.value.dataSelecionada!;
    this.buscaVendas(mesInicial);
    this.buscaMeta(mesInicial);

    // 2. Escuta toda vez que o usuário mudar o mês no input
    this.date.get('dataSelecionada')?.valueChanges.subscribe((novaData) => {
      if (novaData) {
        // Evita problema de fuso horário no DatePipe
        this.dataSelecionada = new Date(`${novaData}-01T12:00:00`);
        this.buscaVendas(novaData);
        this.buscaMeta(novaData);
      }
    });
  }

  // Converte Date para 'YYYY-MM' (padrão do input type="month")
  private formatarParaInput(data: Date): string {
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    return `${ano}-${mes}`;
  }

  buscaVendas(dataSelecionada: Date | string) {
    this.fechamento = [];
    this.Service.getVendas(dataSelecionada).subscribe({
      next: (result) => {
        console.log('Retorno vendas:', result);
        this.fechamento = result.dados; // Atualiza a variável com os dados retornados
        this._cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao buscar vendas:', erro);
      }
    });
  }

  buscaMeta(dataSelecionada: Date | string) {
    this.meta = [];
    this.valorMeta = 0; // Zera o valor antes de buscar o novo mês

    this.Service.getMeta(dataSelecionada).subscribe({
      next: (resultt) => {
        console.log('Retorno meta:', resultt)
        this.meta = resultt.dados;

        this.valorMeta = this.meta[0]?.valor || 0;

        this._cdr.detectChanges();

      },
      error: (erro) => {
        console.error('Erro ao buscar meta:', erro);
      }
    })
  }
}
