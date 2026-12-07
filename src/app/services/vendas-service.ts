import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { VendasInterface } from '../vendas/interface/vendas-interface';
import { Observable } from 'rxjs';

@Service()
export class VendasService {
    private readonly _http = inject(HttpClient);
    private readonly _urlCrud = 'http://192.168.1.37:82/polimedica/crud/vendas';
    private readonly _url = 'http://192.168.1.37:82/polimedica/vendas';

    getVendas(data?: Date): Observable<{value: VendasInterface[]}> {
        console.log('Data selecionada para busca de vendas:', data);
        const ano = data!.getFullYear();
        const mes = data!.getMonth() + 1;

        const url = `${this._urlCrud}/data/${ano}/${mes}`;
        return this._http.get<{value: VendasInterface[]}>(url);
    }

    addVendas(vendas: VendasInterface) {
        return this._http.post(this._urlCrud, vendas);
    }
}
