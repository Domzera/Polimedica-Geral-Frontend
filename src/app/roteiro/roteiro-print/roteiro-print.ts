import { Component, OnInit } from '@angular/core';
import { iClienteApi } from '../interface/api-response';
import { Router } from '@angular/router';
import { ButonComponent } from '../../components/buton-component/buton-component';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [ButonComponent, CurrencyPipe],
  selector: 'app-roteiro-print',
  styleUrl: './roteiro-print.css',
  templateUrl: './roteiro-print.html',
})
export class RoteiroPrint implements OnInit {
  roteiros: iClienteApi[] = [];
  periodo: string = '';

  constructor(private router: Router) { }

  ngOnInit(): void {
    const dados = history.state;
    console.log("DADOS RECEBIDOS: ", dados);

    if (dados && dados.roteiros) {
      this.roteiros = [...dados.roteiros].sort((a: iClienteApi, b: iClienteApi) =>
        (a.cidade || '').localeCompare(b.cidade || '') || (a.bairro || '').localeCompare(b.bairro || '')
      );
      this.periodo = dados.periodo || '';
    }
  }

  imprimir(): void {
    window.print(); // Abre a tela de impressão do navegador
  }

}
