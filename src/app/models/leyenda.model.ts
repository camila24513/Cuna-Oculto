export interface Leyenda {
  id?: string;
  titulo: string;
  descripcion: string;
  imagen: string;
  categoria: string;
  ubicacion?: string;
  lat?: number;
  lng?: number;
  rank?: number;
  votos?: number;
  lugar?: string;
  imagenUrl?: string;
}

export { LEYENDAS_MOCK } from './leyendas.mock';