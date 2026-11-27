// Envelope padrão retornado pelo seu backend (reutilizável em todo o projeto)
export interface ApiResponse<T> {
  value: T;
  statusCode: number;
  contentType?: string | null;
  jsonSerializerOptions?: unknown;
}

// Sua interface atual usada nos componentes e na tabela
export interface iCliente {
  id: number;
  cliente: string; // Na API vem como -cliente-
  cidade: string;
  bairro: string;
  observacao: string;
  cartao: number;
  lojaPolimedica: string;
  pedidoNf: string;
  dinheiroCheque: number;
  troco: number;
  periodo: string;
  vendedor: string;
  responsavel: string;
  entregue: boolean;
  data: string;
}
