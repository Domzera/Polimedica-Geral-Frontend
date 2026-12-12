import { CurrencyPipe, PercentPipe } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { VendasDiarias, VendasInterface, vendasList } from '../../interface/vendas-interface';

@Component({
  imports: [CurrencyPipe, PercentPipe],
  selector: 'app-vendas-tabela-home',
  styleUrl: './vendas-tabela-home.css',
  templateUrl: './vendas-tabela-home.html',
})
export class VendasTabelaHome implements OnChanges {
  valor: number[][] = [];
  quant: number[][] = [];
  nome: string[] = ['Priscila', 'Gisele', 'Érica', 'Claudia', 'Daniele', 'Lilian', 'Outros'];
  
  // Novas propriedades para os totais
  totalDiaValor: number[] = [];
  totalDiaQuant: number[] = [];
  totalUsuarioValor: number[] = [];
  totalUsuarioQuant: number[] = [];
  totalGeralValor: number = 0;
  totalGeralQuant: number = 0;

  @Input() porcentagem: number = 0;
  @Input() dados: VendasInterface[] = [];
  vendasOrganizadas: VendasInterface[] = [];
  vendasLista: vendasList[][] = [];
  individual: VendasDiarias[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['dados'] && this.dados?.length > 0) {
      this.vendasOrganizadas = [...this.dados].sort((a, b) => {
        const dataA = a.data ? new Date(a.data) : new Date(0);
        const dataB = b.data ? new Date(b.data) : new Date(0);
        return dataA.getTime() - dataB.getTime();
      });

      const totalDias = 31;
      const totalUsuarios = this.nome.length;

      // Inicializa matrizes e arrays de totais zerados
      this.valor = Array.from({ length: totalDias + 1 }, () => Array(totalUsuarios).fill(0));
      this.quant = Array.from({ length: totalDias + 1 }, () => Array(totalUsuarios).fill(0));
      this.totalDiaValor = Array(totalDias + 1).fill(0);
      this.totalDiaQuant = Array(totalDias + 1).fill(0);
      this.totalUsuarioValor = Array(totalUsuarios).fill(0);
      this.totalUsuarioQuant = Array(totalUsuarios).fill(0);
      this.totalGeralValor = 0;
      this.totalGeralQuant = 0;

      // Preenche valores e já acumula todos os totais de uma só vez
      this.vendasOrganizadas.forEach((venda) => {
        if (venda.data) {
          const dia = new Date(venda.data).getUTCDate();
          const usuarioIndex = venda.userId;

          if (dia >= 1 && dia <= 31 && usuarioIndex >= 0 && usuarioIndex < totalUsuarios) {
            const val = venda.valor || 0;
            const qtd = venda.quantAtend || 0;

            // Célula individual [dia][usuário]
            this.valor[dia][usuarioIndex] += val;
            this.quant[dia][usuarioIndex] += qtd;

            // Soma da linha (Total do Dia)
            this.totalDiaValor[dia] += val;
            this.totalDiaQuant[dia] += qtd;

            // Soma da coluna (Total do Usuário no mês)
            this.totalUsuarioValor[usuarioIndex] += val;
            this.totalUsuarioQuant[usuarioIndex] += qtd;

            // Soma Geral (Total do Mês)
            this.totalGeralValor += val;
            this.totalGeralQuant += qtd;
          }
        }
      });
    } else {
      console.log('Nenhum dado recebido ou o array está vazio.');
    }
  }
}
