// Envelope padrão retornado pelo seu backend (reutilizável em todo o projeto)
export interface ApiResponse<T> {
  value: T;
  statusCode: number;
  contentType?: string | null;
  jsonSerializerOptions?: unknown;
}

// Formato exato do objeto que vem dentro de 'value' na API
export interface iClienteApi {
  id: number;
  cliente: string; // Na API vem como -cliente-
  cidade: string;
  bairro: string;
  observacao: string;
  cartao: number;
  lojaPoli: string;
  pedido: string;
  dinheiroCheque: number;
  troco: number;
  periodo: string;
  vendedor: string;
  responsavel: string;
  entregue: boolean;
  data: string;
}

// Sua interface atual usada nos componentes e na tabela
// export interface iCliente {
//   nome: string;
//   cidade: string;
//   bairro: string;
//   observacao: string;
//   cartao: number;
//   lojaPoli: string;
//   pedido: string;
//   dinheiro: number;
//   troco: number;
//   periodo: string;
//   vendedor: string;
//   responsavel: string;
// }
