import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButonComponent } from '../../components/buton-component/buton-component';
import { VendasService } from '../../services/vendas-service';

@Component({
  imports: [ReactiveFormsModule, ReactiveFormsModule, ButonComponent],
  selector: 'app-vendas-add',
  styleUrl: './vendas-add.css',
  templateUrl: './vendas-add.html',
})
export class VendasAdd {

  constructor(
    private vendasService: VendasService
  ) { };

  vendasForm = new FormGroup({
    nome: new FormControl('', { validators: [Validators.required], nonNullable: true }),
    valor: new FormControl(0, { nonNullable: true }),
    quantidade: new FormControl(0, { nonNullable: true }),
    data: new FormControl('', { nonNullable: true }),
  });

  vendasSubmit() {
    console.log("Submi => ", this.vendasForm.value);

    this.vendasService.addVendas(this.vendasForm.getRawValue()).subscribe({
      next: (resposta) => {
        console.log('Salvo com sucesso:', resposta);
        this.ZeraForm(); // Limpa o formulário apenas após confirmar o salvamento
      },
      error: (erro) => {
        console.error('Erro ao salvar no servidor:', erro);
      }
    });
  }
  subscribe(arg0: { next: (resposta: any) => void; error: (erro: any) => void; }) {
    throw new Error('Method not implemented.');
  }

  ZeraForm() {
    this.vendasForm.setValue({
      nome: '',
      valor: 0,
      quantidade: 0,
      data: '',
    });
  }

}
