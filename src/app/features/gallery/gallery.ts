import { NgFor, NgIf } from '@angular/common';
import { Lightbox } from '../../shared/lightbox/lightbox';
import { Component, signal } from '@angular/core';


interface GalleryPhoto {
  src: string;
  fullSrc: string;
  label: string;
  alt: string;
}

// Fonction utilitaire : en dehors de la classe
function createPhoto(fileName: string, alt: string): GalleryPhoto {
  return {
    src: `/images/th_${fileName}`,
    fullSrc: `/images/${fileName}`,
    label: `Agrandir la photo : ${alt}`,
    alt
  };
}

@Component({
  standalone: true,
  selector: 'app-gallery',
  imports: [NgFor, NgIf, Lightbox],
  templateUrl: './gallery.html',
})
export class Gallery {
  readonly photos = [
{ src: "/images/th_app-sal-pic4.webp", label: "Agrandir la photo du séjour", alt: "Le séjour" },
{ src: "/images/th_app-terr1.webp", label: "Agrandir la photo de la terrasse", alt: "La terrasse" },
{ src: "/images/th_app-cui-pic3.webp", label: "Agrandir la photo de la cuisine", alt: "La cuisine équipée" },
{ src: "/images/th_app-chambre3.webp", label: "Agrandir la photo du coin nuit", alt: "Le coin nuit" },
{ src: "/images/th_app-sdb1.webp", label: "Agrandir la photo de la salle de bains", alt: "La salle de bains" },
{ src: "/images/th_out-bdm-cros0.webp", label: "Agrandir la photo du bord de mer", alt: "Le bord de mer à Cros-de-Cagnes" },
{ src: "/images/th_res-ext-immeuble.webp", label: "Agrandir la photo de la résidence", alt: "La résidence des Bréguières" },
  ];
   readonly selected = signal<{ src: string; alt: string } | null>(null);
  //readonly selected = signal<GalleryPhoto | null>(null);

  //TODO 1.0.0 : a utiliser pour mieux presenter
  readonly gallerySections = [
  {
    id: 'apartment',
    title: 'L’appartement',
    description: 'Découvrez les espaces et les équipements du logement.',
    categories: [
      {
        title: 'Le salon',
        photos: [
          createPhoto('app-sal-pic1.webp', 'Le séjour'),
          createPhoto('app-sal-pic2.webp', 'Le séjour'),
          createPhoto('app-sal-pic3.webp', 'Le séjour'),
          createPhoto('app-sal-pic4.webp', 'Le séjour')
        ]
      },
      {
        title: 'La cuisine',
        photos: [
          createPhoto('app-cui-pic1.webp', 'La cuisine équipée'),
          createPhoto('app-cui-pic2.webp', 'La cuisine équipée'),
          createPhoto('app-cui-pic3.webp', 'La cuisine équipée')
        ]
      },
      {
        title: 'La chambre',
        photos: [
          createPhoto('app-chambre1.webp', 'Le coin nuit'),
          createPhoto('app-chambre2.webp', 'Le coin nuit'),
          createPhoto('app-chambre3.webp', 'Le coin nuit')
        ]
      },
      {
        title: 'La salle de bains',
        photos: [
          createPhoto('app-sdb1.webp', 'La salle de bains')
        ]
      },
      {
        title: 'La terrasse',
        photos: [
          createPhoto('app-terr1.webp', 'La terrasse'),
          createPhoto('app-terr2.webp', 'La terrasse')
        ]
      }
    ]
  },
  {
    id: 'residence',
    title: 'La résidence',
    description: 'Les extérieurs, les accès et les équipements de la résidence.',
    categories: [
      {
        title: 'Les extérieurs',
        photos: [
          createPhoto('res-ext-immeuble.webp', 'La résidence des Bréguières'),
          createPhoto('res-ext-18bis.webp', 'La résidence'),
          createPhoto('res-ext-entree.webp', 'L’entrée de la résidence'),
          createPhoto('res-ext-portail.webp', 'Le portail'),
          createPhoto('res-ext-allee.webp', 'L’allée de la résidence'),
          createPhoto('res-ext-allee2.webp', 'L’allée de la résidence'),
          createPhoto('res-ext-allee-pied1.webp', 'Les abords de la résidence'),
          createPhoto('res-ext-pelouse.webp', 'Les espaces verts'),
          createPhoto('res-ext-yucca.webp', 'Les espaces verts')
        ]
      },
      {
        title: 'Le stationnement',
        photos: [
          createPhoto('res-ext-parking.webp', 'Le parking extérieur'),
          createPhoto('res-ext-parking1.webp', 'Le parking'),
          createPhoto('res-ext-parking2.webp', 'Le parking')
        ]
      },
      {
        title: 'Les équipements et accès',
        photos: [
          createPhoto('res-ext-parlophone.webp', 'Le parlophone'),
          createPhoto('res-n-1-ascenseur.webp', 'L’ascenseur'),
          createPhoto('res-n-1-ascenseur-illustre.webp', 'L’accès à l’ascenseur'),
          createPhoto('res-n-1-poubelle-jaune.webp', 'Le local de tri sélectif')
        ]
      }
    ]
  },
  {
    id: 'surroundings',
    title: 'Les alentours',
    description: 'Profitez du bord de mer et découvrez les moyens de transport à proximité.',
    categories: [
      {
        title: 'Le bord de mer',
        photos: [
          createPhoto('out-bdm-cros0.webp', 'Le bord de mer à Cros-de-Cagnes'),
          createPhoto('out-bdm-cros1.webp', 'Le bord de mer à Cros-de-Cagnes'),
          createPhoto('out-bdm-cros2.webp', 'La promenade du bord de mer'),
          createPhoto('out-bdm-cros3.webp', 'La plage à Cros-de-Cagnes'),
          createPhoto('out-bdm-night.webp', 'Le bord de mer de nuit'),
          createPhoto('out-bdm-night2.webp', 'Le bord de mer de nuit'),
          createPhoto('ext-plage.webp', 'La plage')
        ]
      },
      {
        title: 'Les transports',
        photos: [
          createPhoto('out-bus.webp', 'L’arrêt de bus'),
          createPhoto('out-gare.webp', 'La gare'),
          createPhoto('out-trot.webp', 'Le service de trottinettes')
        ]
      }
    ]
  }
] as const;


}
