import { Modelo } from '../types/modelo.type';

export interface IPensamento {
  id: number;
  pensamento: string;
  autoria: string;
  modeloSelecionado: Modelo;
  dataCriacao: Date;
  favoritado: boolean;
}
