import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { TableRoteiro } from '../../components/table-roteiro/table-roteiro';
import { ApiResponse, iCliente, iClienteApi } from '../interface/api-response';
import { RoteiroService } from '../../services/roteiro-service';
import { DatePipe } from '@angular/common';
import { FormsModule, FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { ButonComponent } from '../../components/buton-component/buton-component';
import { TablePesquisa } from '../../components/table-pesquisa/table-pesquisa';

@Component({
  imports: [TableRoteiro, DatePipe, FormsModule, ReactiveFormsModule, ButonComponent, TablePesquisa],
  selector: 'app-roteiro-home',
  styleUrl: './roteiro-home.css',
  templateUrl: './roteiro-home.html',
})
export class RoteiroHome implements OnInit {
  private readonly Service = inject(RoteiroService);

  lcliente!: iCliente[]; // Recebe a lista completa dos roteiros do dia
  dataSelecionada: Date = new Date();//Data inicial
  listaClientes: iCliente[] = [];
  listaPesquisa: iCliente[] = [];
  pesquisaNome: string = '';
  pesquisaPedido: string = '';

  //Separa a lista por periodo para mostrar no HTML
  periodo1: iCliente[] = [];
  periodo2: iCliente[] = [];
  periodo3: iCliente[] = [];
  periodo4: iCliente[] = [];
  periodo5: iCliente[] = [];

  date = new FormGroup({
    dataSelecionada: new FormControl<string | null>(null) // Input date nativo usa string (YYYY-MM-DD)
  });

  constructor(
    private _cdr: ChangeDetectorRef
  ) { }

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

        const dadosClientes = result.value;

        if (dadosClientes && Array.isArray(dadosClientes)) {
          this.listaClientes = dadosClientes.map((clienteS: iClienteApi): iCliente => {
            return {
              nome: clienteS.cliente,
              cidade: clienteS.cidade,
              bairro: clienteS.bairro,
              observacao: clienteS.observacao,
              cartao: clienteS.cartao,
              pedido: clienteS.pedido,
              dinheiro: clienteS.dinheiroCheque,
              troco: clienteS.troco,
              periodo: clienteS.periodo
            };
          }).sort((a, b) => a.nome.localeCompare(b.nome));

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

  ordena(nomes: iClienteApi[]) {

    const ordem = nomes.map((dados: iClienteApi) => {
      return {
        nome: dados.cliente,
        cidade: dados.cidade,
        bairro: dados.bairro,
        observacao: dados.observacao,
        cartao: dados.cartao || 0,
        pedido: dados.pedido,
        dinheiro: dados.dinheiroCheque || 0,
        troco: dados.troco || 0,
        periodo: dados.periodo == '1' ? "Entregas antes das 10:00h" :
          dados.periodo == '2' ? "Entregas depois das 10:30h" :
          dados.periodo == '3' ? "Entregas depois das 13:30h" :
          dados.periodo == '4' ? "Entregas finais" : "Entregas EXTRAS",
      }
    }).sort((a, b) => String(b.nome || '').localeCompare(String(a.nome || '')))
    // console.log("Ordem: ", ordem);
    return ordem;
  };


}
