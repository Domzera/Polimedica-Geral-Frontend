import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { ApiResponse, iClienteApi } from '../interface/api-response';
import { RoteiroService } from '../../services/roteiro-service';
import { FormsModule, FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { ButonComponent } from '../../components/buton-component/buton-component';
import { TablePesquisa } from '../../components/table-pesquisa/table-pesquisa';
import { TableRoteiro } from '../../components/table-roteiro/table-roteiro';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, ReactiveFormsModule, ButonComponent, TablePesquisa, TableRoteiro, DatePipe, RouterLink],
  selector: 'app-roteiro-home',
  styleUrl: './roteiro-home.css',
  templateUrl: './roteiro-home.html',
})
export class RoteiroHome implements OnInit {
  private readonly Service = inject(RoteiroService);
  private readonly router = inject(Router);

  lcliente!: iClienteApi[]; // Recebe a lista completa dos roteiros do dia
  dataSelecionada: Date = new Date();//Data inicial
  listaClientes: iClienteApi[] = [];
  listaPesquisa: iClienteApi[] = [];
  todosRoteiros: iClienteApi[] = [];
  pesquisaNome: string = '';
  pesquisaPedido: string = '';

  //Separa a lista por periodo para mostrar no HTML
  periodo1: iClienteApi[] = [];
  periodo2: iClienteApi[] = [];
  periodo3: iClienteApi[] = [];
  periodo4: iClienteApi[] = [];
  periodo5: iClienteApi[] = [];

  date = new FormGroup({
    dataSelecionada: new FormControl<string | null>(null) // Input date nativo usa string (YYYY-MM-DD)
  });

  constructor(
    private _cdr: ChangeDetectorRef
  ) { }

  imprimirRoteiro(numeroPeriodo: string): void {
    this.router.navigate(['/roteiro/imprimir'], {
      state: {
        roteiros: this.todosRoteiros, // Envia o result.value completo
        periodo: numeroPeriodo        // Envia qual período deve ser filtrado na impressão
      }
    });
  }

  ngOnInit(): void {
    this.buscaRoteiros(this.dataSelecionada);

    this.date.get('dataSelecionada')?.valueChanges.subscribe((valorString) => {
      const objetoDate = new Date(`${valorString}T00:00:00`);
      this.buscaRoteiros(objetoDate);
      this.dataSelecionada = objetoDate;
    });
  }

  buscaRoteiros(dataParaBuscar: Date) {
    this.Service.getRoteiro(dataParaBuscar).subscribe({
      next: (result: ApiResponse<iClienteApi[]>) => {
        this.listaPesquisa = [];
        this.listaClientes = []; // Iniciando a Lista Vazia
        this.periodo1 = [];
        this.periodo2 = [];
        this.periodo3 = [];
        this.periodo4 = [];
        this.periodo5 = [];

        // console.log("Result = ", result.value); // este result aqui!
        this.todosRoteiros = result.value || [];

        const dadosClientes = result.value;

        if (dadosClientes && Array.isArray(dadosClientes)) {
          this.listaClientes = dadosClientes.map((clienteS: iClienteApi): iClienteApi => {
            return {
              id: clienteS.id,
              cliente: clienteS.cliente,
              cidade: clienteS.cidade,
              bairro: clienteS.bairro,
              observacao: clienteS.observacao,
              cartao: clienteS.cartao,
              lojaPoli: clienteS.lojaPoli,
              pedido: clienteS.pedido,
              dinheiroCheque: clienteS.dinheiroCheque,
              troco: clienteS.troco,
              vendedor: clienteS.vendedor,
              responsavel: clienteS.responsavel,
              periodo: clienteS.periodo,
              entregue: clienteS.entregue,
              data: clienteS.data
            };
          }).sort((a, b) => a.cliente.localeCompare(b.cliente));

          this.listaClientes.forEach((cliente) => {
            switch (cliente.periodo) {
              case '1': this.periodo1.push(cliente); break;
              case '2': this.periodo2.push(cliente); break;
              case '3': this.periodo3.push(cliente); break;
              case '4': this.periodo4.push(cliente); break;
              case '5': this.periodo5.push(cliente); break;
            }
          });

          this._cdr.detectChanges();
        } else {
          this.listaClientes = [];
          this._cdr.detectChanges();
        }
      },
      error: (err) => {
        console.log('Error => ', err);
      }
    });
  }

  pesquisar() {
    const nome = this.pesquisaNome?.trim();
    const pedido = this.pesquisaPedido?.trim();

    console.log('Nome: ' + nome + " /Pedido: " + pedido)

    if (nome) {
      this.Service.getCliente(nome).subscribe({
        next: (result: ApiResponse<iClienteApi>) => {

          const nomes = Array.isArray(result?.value) ? result.value : [];

          if (nomes.length > 0 && Array.isArray(nomes)) {
            this.listaClientes = [];
            this.listaPesquisa = this.ordena(nomes);

            this._cdr.detectChanges();
            this.pesquisaNome = "";
          } else {
            this.listaPesquisa = [];
            this._cdr.detectChanges();
            window.alert(`Clientes ${nome} não encontrado`);
            this.pesquisaNome = '';
          }
          this._cdr.detectChanges();
        },
        error: (err) => {
          console.error('Erro na requisição getCliente:', err);
          window.alert(err);
          this.listaPesquisa = [];
          this._cdr.detectChanges();
        }
      });
    } else if (pedido) {
      this.Service.getPedido(pedido).subscribe({
        next: (result: ApiResponse<iClienteApi>) => {

          const pedidos = Array.isArray(result?.value) ? result.value : [];
          console.log("Result Pedidos: ", pedidos);

          if (pedidos.length >= 0 && Array.isArray(pedidos)) {
            this.listaClientes = [];
            this.listaPesquisa = this.ordena(pedidos);

            this.listaPesquisa.forEach((cliente) => {
              switch (cliente.periodo) {
                case '1': this.periodo1.push(cliente); break;
                case '2': this.periodo2.push(cliente); break;
                case '3': this.periodo3.push(cliente); break;
                case '4': this.periodo4.push(cliente); break;
                case '5': this.periodo5.push(cliente); break;
              }
            });

            this._cdr.detectChanges();
            this.pesquisaPedido = '';
          } else {
            this.listaPesquisa = [];
            this._cdr.detectChanges();
            window.alert(`Clientes ${pedido} não encontrado`);
            this.pesquisaPedido = '';
          }
          this._cdr.detectChanges();
        },
        error: (err) => {
          console.error('Erro na requisição getCliente:', err);
          window.alert(err);
          this.listaPesquisa = [];
          this._cdr.detectChanges();
        }
      });
    } else {
      console.log('Nenhum campo foi preenchido.');
      window.alert(`Nenhum campo foi preenchido.`);
      this.pesquisaPedido = "";
      this.pesquisaNome = "";
    }
  }

  ordena(clientes: iClienteApi[]) {

    const ordem = clientes.map((dados: iClienteApi) => {
      return {
        id: dados.id,
        cliente: dados.cliente,
        cidade: dados.cidade,
        bairro: dados.bairro,
        observacao: dados.observacao,
        cartao: dados.cartao || 0,
        pedido: dados.pedido,
        lojaPoli: dados.lojaPoli,
        dinheiroCheque: dados.dinheiroCheque || 0,
        troco: dados.troco || 0,
        vendedor: dados.vendedor,
        responsavel: dados.responsavel,
        periodo: dados.periodo == '1' ? "Entregas antes das 10:00h" :
          dados.periodo == '2' ? "Entregas depois das 10:30h" :
            dados.periodo == '3' ? "Entregas depois das 13:30h" :
              dados.periodo == '4' ? "Entregas finais" : "Entregas EXTRAS",
        entregue: dados.entregue,
        data: dados.data,
      }
    }).sort((a, b) => String(b.cliente || '').localeCompare(String(a.cliente || '')))
    // console.log("Ordem: ", ordem);
    return ordem;
  };


}
