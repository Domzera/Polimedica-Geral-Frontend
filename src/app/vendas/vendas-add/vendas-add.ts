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
    userId: new FormControl(0, { nonNullable: true }),
    userType: new FormControl('', { nonNullable: true }),
    valor: new FormControl(0, { nonNullable: true }),
    conta: new FormControl('', { nonNullable: true }),
    quantAtend: new FormControl(0, { nonNullable: true }),
    data: new FormControl('', { nonNullable: true }),
  });

  vendasSubmit() {
    console.log("Submi => ", this.vendasForm.value);
    let dataForm = this.vendasForm.value.data;

    if (!dataForm) {
      const hoje = new Date();
      // Ajusta o fuso horário local para não correr o risco de pegar o dia seguinte à noite
      const offset = hoje.getTimezoneOffset() * 60000;
      dataForm = new Date(hoje.getTime() - offset).toISOString().split('T')[0];

      this.vendasForm.patchValue({ data: dataForm });
    }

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
      userId: 0,
      valor: 0,
      quantAtend: 0,
      conta: '',
      data: '',
      userType: '',
    });
  }

}
