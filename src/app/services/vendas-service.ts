import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { ApiResponse, imeta, VendasInterface } from '../vendas/interface/vendas-interface';
import { Observable } from 'rxjs';

@Service()
export class VendasService {
    private readonly _http = inject(HttpClient);
    private readonly _urlCrud = 'http://192.168.1.37:82/polimedica/crud/vendas';
    private readonly _urlMeta = 'http://192.168.1.37:82/polimedica/meta';

    getVendas(data?: Date | string): Observable<ApiResponse<VendasInterface[]>>{
        let ano: number;
        let mes: number;

        if (typeof data === 'string' && data.includes('-')) {
            // Quando vem do <input type="month">, o formato é "YYYY-MM" (ex: "2026-12")
            const partes = data.split('-');
            ano = Number(partes[0]);
            mes = Number(partes[1]);
        } else {
            // Quando vem como objeto Date ou vazio
            const dataConsulta = (data instanceof Date) ? data : new Date();
            ano = dataConsulta.getFullYear();
            mes = dataConsulta.getMonth() + 1;
        }

        console.log(`Ano: ${ano}, Mês: ${mes}`);

        try {
            const url = `${this._urlCrud}/${ano}/${mes}`;
             return this._http.get<ApiResponse<VendasInterface[]>>(url);
        } catch (error) {
            console.error('Erro ao buscar vendas:', error);
            throw error;
        }
    }
     getMeta(data?: Date | string): Observable<ApiResponse<imeta[]>>{
        let ano: number;
        let mes: number;

        if (typeof data === 'string' && data.includes('-')) {
            // Quando vem do <input type="month">, o formato é "YYYY-MM" (ex: "2026-12")
            const partes = data.split('-');
            ano = Number(partes[0]);
            mes = Number(partes[1]);
        } else {
            // Quando vem como objeto Date ou vazio
            const dataConsulta = (data instanceof Date) ? data : new Date();
            ano = dataConsulta.getFullYear();
            mes = dataConsulta.getMonth() + 1;
        }

        try {
            const url = `${this._urlMeta}/${ano}/${mes}`;
             return this._http.get<ApiResponse<imeta[]>>(url);
        } catch (error) {
            console.error('Erro ao buscar vendas:', error);
            throw error;
        }
    }


    addVendas(vendas: VendasInterface) {
        try {
            return this._http.post(this._urlCrud, vendas);
        } catch (error) {
            console.error('Erro ao adicionar venda:', error);
            throw error;
        }
    }

    addMeta(meta: imeta) {
        try {
            return this._http.post(this._urlMeta, meta);
        } catch (error) {
            console.error('Erro ao adicionar venda:', error);
            throw error;
        }
    }
}
