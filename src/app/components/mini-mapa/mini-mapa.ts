import { Component, Input, AfterViewInit, OnDestroy } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-mini-mapa',
  standalone: true,
  template: `<div [id]="mapId" class="mini-map-box"></div>`,
  styles: [`
    .mini-map-box {
      width: 100%;
      height: 130px;
      border-radius: 6px;
      border: 1px solid rgba(56, 189, 248, 0.3);
      margin-top: 8px;
      z-index: 1;
    }
  `]
})
export class MiniMapaComponent implements AfterViewInit, OnDestroy {
  @Input() lat!: number;
  @Input() lng!: number;
  @Input() titulo: string = '';
  @Input() idUnico: string = Math.random().toString(36).substring(2, 9);

  public mapId!: string;
  private map!: L.Map;

  ngOnInit(): void {
    this.mapId = 'mini-map-' + this.idUnico;
  }

  ngAfterViewInit(): void {
    if (!this.lat || !this.lng) return;

    setTimeout(() => {
      const contenedor = document.getElementById(this.mapId);
      if (!contenedor || this.map) return;

      const iconoPin = L.icon({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });

      this.map = L.map(this.mapId, {
        center: [this.lat, this.lng],
        zoom: 14,
        scrollWheelZoom: false,
        dragging: false,
        zoomControl: false
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: ''
      }).addTo(this.map);

      L.marker([this.lat, this.lng], { icon: iconoPin }).addTo(this.map);

      this.map.invalidateSize();
    }, 150);
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
    }
  }
}