export interface ApiResponse<T> {
  sucesso: boolean;
  mensagem: string;
  dados: T;
}

export interface VendasInterface {
  id?: number;
  userId: number;
  valor: number;
  quantAtend: number;
  data?: string;
}

export interface VendasDiarias {
  userId: number;
  valor: number;
  quantAtend: number;
  dia: number;
}

export interface vendasList {
  valor: number;
  quantidade: number;
}

export interface imeta {
  data: string;
  valor: number;
}
