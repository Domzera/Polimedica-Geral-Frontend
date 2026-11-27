import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiResponse, iClienteApi } from '../roteiro/interface/api-response';

@Service()
export class RoteiroService {
  private readonly _http = inject(HttpClient);
  private readonly _urlCrud = 'http://192.168.1.37:82/polimedica/crud/roteiro';
  private readonly _url = 'http://192.168.1.37:82/polimedica/roteiro';

  getRoteiro(data?: Date): Observable<ApiResponse<iClienteApi[]>> {
    const ano = data!.getFullYear();
    const mes = data!.getMonth() + 1;
    const dia = data!.getDate();

    const url = `${this._urlCrud}/data/${ano}/${mes}/${dia}`;

    return this._http.get<ApiResponse<iClienteApi[]>>(url, { responseType: 'json' });
  }

  getPedido(pedido: string): Observable<ApiResponse<iClienteApi>> {
    console.log('Busca por pedido: ', pedido);
    const url = `${this._url}/pedido/${pedido}`;
    return this._http.get<ApiResponse<iClienteApi>>(url, { responseType: 'json' });
  }

  getCliente(cliente: string): Observable<ApiResponse<iClienteApi>> {
    console.log('Busca por nome: ', cliente);
    const url = `${this._url}/name/${cliente}`;
    return this._http.get<ApiResponse<iClienteApi>>(url, { responseType: 'json' });
  }

  getRoteiroById(id:number): Observable<iClienteApi>{
    const url = `${this._url}/${id}`;

    return this._http
    .get<{value: iClienteApi}>(url, {responseType: 'json'})
    .pipe(map(resp => resp.value));
  }


  addRoteiro(roteiro: iClienteApi) {
    const url = `${this._urlCrud}`;
    
    return this._http.post<iClienteApi>(url, roteiro, { responseType: 'text' });
  }
  
  deleteRoteiro(id:number): Observable<number>{
    const url = `${this._urlCrud}/${id}`;

    return this._http.delete<number>(url, {responseType: 'json'});
  }

  updateRoteiro(id: number, dados: iClienteApi): Observable<iClienteApi> {
    console.log('Dados enviados para atualização:', dados);
    const url = `${this._urlCrud}/${id}`;
    return this._http.put<iClienteApi>(url, dados, { responseType: 'text' });
  }


}
