import { Component } from '@angular/core';
import { ButonComponent } from '../../components/buton-component/buton-component';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { VendasService } from '../../services/vendas-service';

@Component({
  imports: [FormsModule, ReactiveFormsModule, ReactiveFormsModule, ButonComponent],
  selector: 'app-meta-add',
  styleUrl: './meta-add.css',
  templateUrl: './meta-add.html',
})
export class MetaAdd {

  constructor(
    private vendasAddService: VendasService
  ) { }

  metaForm = new FormGroup({
    valor: new FormControl(0, { nonNullable: true }),
    data: new FormControl('', { nonNullable: true }),
  });

  ZeraForm() {
    this.metaForm.setValue({
      valor: 0,
      data: '',
    })
  }

  metaSubmit(){

    const dataCampo = this.metaForm.get('data')?.value;
    if (!dataCampo || dataCampo === '') {
      const dataAtual = new Date().toISOString().split('T')[0]; // Formato YYYY-MM-DD

      this.metaForm.patchValue({
        data: dataAtual
      });

      console.log("Submit",dataAtual);
    }
      this.vendasAddService.addMeta(this.metaForm.getRawValue()).subscribe({
    next: (resposta) => {
      console.log('Salvo com sucesso:', resposta);
      this.ZeraForm(); // Limpa o formulário apenas após confirmar o salvamento
    },
    error: (erro) => {
      console.error('Erro ao salvar no servidor:', erro);
    }
  });
    }

  }  

