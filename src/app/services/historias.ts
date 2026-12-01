import { Injectable } from '@angular/core';
import { Leyenda, LEYENDAS_MOCK } from '../models/leyenda.model';

export interface HistoriaItem {
  id: number;
  titulo: string;
  categoria: string;
  descripcion?: string;
  ubicacion?: string;
  autor?: string;
  fecha: string;
  imagen: string;
  calificacionPromedio?: number;
  totalVotos?: number;
}

@Injectable({
  providedIn: 'root'
})
export class HistoriasService {
  private readonly KEY_PUBLICADAS = 'cuna_publicadas';
  private readonly KEY_BORRADORES = 'cuna_borradores';
  private readonly KEY_FAVORITOS = 'cuna_favoritos';
  private readonly KEY_FOTO = 'cuna_foto_perfil';
  private readonly KEY_CALIFICACIONES = 'cuna_calificaciones';

  constructor() {
    this.inicializarDatosPorDefecto();
  }

  private inicializarDatosPorDefecto(): void {
    if (!localStorage.getItem(this.KEY_PUBLICADAS)) {
      const iniciales: HistoriaItem[] = [
        {
          id: 1,
          titulo: 'La Casa de los Lamentos',
          categoria: 'Mitos Dolorenses',
          descripcion: 'Relato tradicional sobre los ecos y misterios de una antigua casona.',
          autor: 'Cronista Dolorense',
          fecha: '12 Nov 2026',
          imagen: 'fondoapp.png'
        }
      ];
      localStorage.setItem(this.KEY_PUBLICADAS, JSON.stringify(iniciales));
    }
  }

  // --- FOTO DE PERFIL ---
  obtenerFotoPerfil(): string {
    return localStorage.getItem(this.KEY_FOTO) || 'imagen/avatar-default.png';
  }

  guardarFotoPerfil(base64: string): void {
    localStorage.setItem(this.KEY_FOTO, base64);
  }

  // --- MIS HISTORIAS PUBLICADAS ---
  obtenerPublicadas(): HistoriaItem[] {
    return JSON.parse(localStorage.getItem(this.KEY_PUBLICADAS) || '[]');
  }

  // Combina las publicadas por usuarios + todas las leyendas del catálogo (LEYENDAS_MOCK)
  obtenerTodasLasLeyendas(): HistoriaItem[] {
    const publicadas = this.obtenerPublicadas();

    const mocksAdaptados: HistoriaItem[] = LEYENDAS_MOCK.map((m, index) => ({
      id: Number(m.id) || (1000 + index),
      titulo: m.titulo,
      categoria: m.categoria,
      descripcion: m.descripcion,
      ubicacion: m.ubicacion,
      autor: m.autor || (index % 2 === 0 ? 'Cronista Dolorense' : 'Archivo Histórico'),
      fecha: 'Leyenda Tradicional',
      imagen: m.imagen
    }));

    const todas = [...publicadas, ...mocksAdaptados];

    return todas.map(h => {
      const stats = this.obtenerStatsCalificacion(h.titulo);
      return {
        ...h,
        autor: h.autor || 'Cronista Dolorense',
        calificacionPromedio: stats.promedio,
        totalVotos: stats.total
      };
    });
  }

  obtenerHistoriasPorAutor(nombreAutor: string): Leyenda[] {
    const autorLimpio = nombreAutor.toLowerCase().trim();
    return this.obtenerTodasLasLeyendas()
      .filter(h => (h.autor || '').toLowerCase().trim() === autorLimpio)
      .map(h => ({
        id: String(h.id),
        titulo: h.titulo,
        descripcion: h.descripcion || '',
        imagen: h.imagen,
        categoria: h.categoria,
        ubicacion: h.ubicacion,
        autor: h.autor,
        calificacionPromedio: h.calificacionPromedio,
        totalVotos: h.totalVotos
      }));
  }

  publicarHistoria(historia: Omit<HistoriaItem, 'id' | 'fecha'>, borradorId?: number): void {
    const lista = this.obtenerPublicadas();
    const usuarioActivo = JSON.parse(localStorage.getItem('usuario_activo') || 'null');
    const nombreAutor = historia.autor || usuarioActivo?.nombre || 'Narrador Dolorense';

    const nueva: HistoriaItem = {
      ...historia,
      id: Date.now(),
      autor: nombreAutor,
      fecha: new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' }),
      imagen: historia.imagen || 'fondoapp.png'
    };
    lista.unshift(nueva);
    localStorage.setItem(this.KEY_PUBLICADAS, JSON.stringify(lista));

    if (borradorId) {
      this.eliminarBorrador(borradorId);
    }
  }

  eliminarPublicada(id: number): void {
    const lista = this.obtenerPublicadas().filter(h => h.id !== id);
    localStorage.setItem(this.KEY_PUBLICADAS, JSON.stringify(lista));
  }

  // --- BORRADORES ---
  obtenerBorradores(): HistoriaItem[] {
    return JSON.parse(localStorage.getItem(this.KEY_BORRADORES) || '[]');
  }

  guardarBorrador(borrador: Omit<HistoriaItem, 'id' | 'fecha'>, borradorIdExistente?: number): number {
    let lista = this.obtenerBorradores();
    const fechaActual = new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' });

    if (borradorIdExistente) {
      lista = lista.map(b => b.id === borradorIdExistente ? { ...b, ...borrador, fecha: fechaActual } : b);
      localStorage.setItem(this.KEY_BORRADORES, JSON.stringify(lista));
      return borradorIdExistente;
    } else {
      const nuevoId = Date.now();
      lista.unshift({
        ...borrador,
        id: nuevoId,
        titulo: borrador.titulo || 'Historia sin título (Borrador)',
        categoria: borrador.categoria || 'Sin categoría',
        fecha: fechaActual,
        imagen: borrador.imagen || 'fondoapp.png'
      });
      localStorage.setItem(this.KEY_BORRADORES, JSON.stringify(lista));
      return nuevoId;
    }
  }

  eliminarBorrador(id: number): void {
    const lista = this.obtenerBorradores().filter(b => b.id !== id);
    localStorage.setItem(this.KEY_BORRADORES, JSON.stringify(lista));
  }

  // --- FAVORITOS ---
  obtenerFavoritos(): HistoriaItem[] {
    return JSON.parse(localStorage.getItem(this.KEY_FAVORITOS) || '[]');
  }

  toggleFavorito(historia: HistoriaItem): boolean {
    let lista = this.obtenerFavoritos();
    const existe = lista.some(h => h.id === historia.id || h.titulo === historia.titulo);

    if (existe) {
      lista = lista.filter(h => h.id !== historia.id && h.titulo !== historia.titulo);
      localStorage.setItem(this.KEY_FAVORITOS, JSON.stringify(lista));
      return false;
    } else {
      lista.unshift(historia);
      localStorage.setItem(this.KEY_FAVORITOS, JSON.stringify(lista));
      return true;
    }
  }

  // --- CALIFICACIONES ---
  calificarHistoria(titulo: string, puntos: number): void {
    const data = JSON.parse(localStorage.getItem(this.KEY_CALIFICACIONES) || '{}');
    if (!data[titulo]) {
      data[titulo] = { totalPuntos: 0, cantidadVotos: 0, miVoto: 0 };
    }
    const votoAnterior = data[titulo].miVoto || 0;
    if (votoAnterior > 0) {
      data[titulo].totalPuntos = data[titulo].totalPuntos - votoAnterior + puntos;
    } else {
      data[titulo].totalPuntos += puntos;
      data[titulo].cantidadVotos += 1;
    }
    data[titulo].miVoto = puntos;
    localStorage.setItem(this.KEY_CALIFICACIONES, JSON.stringify(data));
  }

  obtenerMiVoto(titulo: string): number {
    const data = JSON.parse(localStorage.getItem(this.KEY_CALIFICACIONES) || '{}');
    return data[titulo]?.miVoto || 0;
  }

  obtenerStatsCalificacion(titulo: string): { promedio: number; total: number } {
    const data = JSON.parse(localStorage.getItem(this.KEY_CALIFICACIONES) || '{}');
    const info = data[titulo];
    if (!info || info.cantidadVotos === 0) {
      return { promedio: 0, total: 0 };
    }
    return {
      promedio: Number((info.totalPuntos / info.cantidadVotos).toFixed(1)),
      total: info.cantidadVotos
    };
  }
}
