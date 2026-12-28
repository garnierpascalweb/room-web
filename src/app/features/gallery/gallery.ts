import { NgFor, NgIf } from '@angular/common';
import { Lightbox } from '../../shared/lightbox/lightbox';
import { Component, signal } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-gallery',
  imports: [NgFor, NgIf, Lightbox],
  templateUrl: './gallery.html',
})
export class Gallery {
  readonly photos = [
    { src: "/pics/TH_APP-SAL-PIC4.JPG", label: "Agrandir la photo du séjour", alt: "Le séjour" },
    { src: "/pics/TH_APP-TERR1.JPG", label: "Agrandir la photo de la terrasse", alt: "La terrasse" },
    { src: "/pics/TH_APP-CUI-PIC3.JPG", label: "Agrandir la photo de la cuisine", alt: "La cuisine équipée" },
    { src: "/pics/TH_APP-CHAMBRE3.JPG", label: "Agrandir la photo du coin nuit", alt: "Le coin nuit" },
    { src: "/pics/TH_APP-SDB1.JPG", label: "Agrandir la photo de la salle de bains", alt: "La salle de bains" },
    { src: "/pics/TH_OUT-BDM-CROS0.JPG", label: "Agrandir la photo du bord de mer", alt: "Le bord de mer à Cros-de-Cagnes" },
    { src: "/pics/TH_RES-EXT-IMMEUBLE.JPG", label: "Agrandir la photo de la résidence", alt: "La résidence des Bréguières" },
  ];
  readonly selected = signal<{ src: string; alt: string } | null>(null);
}
