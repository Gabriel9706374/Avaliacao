export type Movimentacao = {
  id?: string;
  uid: string;
  tipo: 'entrada' | 'saida';
  observacao: string;
  valor: number;
  data: string;
  criadoEm: string;
};
