import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { iClienteApi } from '../../roteiro/interface/api-response';
import { RouterLink } from '@angular/router';
import { ButonComponent } from '../buton-component/buton-component';
import { RoteiroService } from '../../services/roteiro-service'

@Component({
  imports: [CurrencyPipe,RouterLink, ButonComponent],
  selector: 'app-table-roteiro',
  styleUrl: './table-roteiro.css',
  templateUrl: './table-roteiro.html',
})
export class TableRoteiro {
 @Input() clientes: iClienteApi[] = [];
   id!: number;

 constructor(
    private roteiroService: RoteiroService,
    private _cdr: ChangeDetectorRef
  ) { }


   confirmaDelete(idD: number) {
    this.id = idD;
    console.log("Id Delete => " + this.id);
    const aceitou = window.confirm('Deseja realmente excluir este item?' + this.id);

    if (aceitou) {
      this.roteiroService.deleteRoteiro(this.id).subscribe({
        next: (result) => {
          if (result === 1) {
            this._cdr.detectChanges();
          }
        },
        error: (err) => {
          console.log('Error => ', err.message.toString());
        }
      });
    }
  }

}
