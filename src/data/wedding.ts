// All guest-facing content lives here so it can be edited without touching the layout.

const mapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const couple = { bride: "Candice", groom: "Michaël" };

// Saturday 28 August 2027, 14h at the mairie (Europe/Paris, UTC+2 in summer).
export const weddingDate = new Date("2027-08-28T14:00:00+02:00");
export const weddingDateLabel = "Samedi 28 août 2027";
export const rsvpDeadlineLabel = "31 mars 2027";

export const venue = {
  name: "Manoir de Kerleguer",
  city: "Brest",
  mapsUrl: mapsUrl("Manoir de Kerleguer, Brest"),
};

export const townHall = {
  name: "Mairie de Guipavas",
  mapsUrl: mapsUrl("Mairie de Guipavas"),
};

export type ScheduleIcon = "vows" | "arch" | "toast" | "table" | "disco" | "picnic";

export interface ScheduleItem {
  time: string;
  icon: ScheduleIcon;
  title: string;
  description?: string;
  place?: { name: string; mapsUrl: string };
}

export interface ScheduleDay {
  day: string;
  title: string;
  items: ScheduleItem[];
}

export const schedule: ScheduleDay[] = [
  {
    day: "Samedi 28 août",
    title: "Le grand jour",
    items: [
      {
        time: "14h00",
        icon: "vows",
        title: "Cérémonie civile",
        description: "On se dit oui une première fois !",
        place: townHall,
      },
      {
        time: "15h30",
        icon: "arch",
        title: "Cérémonie laïque",
        description: "Dans les jardins du manoir",
        place: venue,
      },
      {
        time: "17h00",
        icon: "toast",
        title: "Cocktail",
        description: "Bulles et ripaille au soleil (on l'espère !)",
      },
      { time: "20h00", icon: "table", title: "Dîner" },
      {
        time: "Ensuite",
        icon: "disco",
        title: "Ouverture du bal & soirée",
        description: "Place à la piste de danse jusqu'au bout de la nuit.",
      },
    ],
  },
  {
    day: "Dimanche 29 août",
    title: "Le retour de noces",
    items: [
      {
        time: "Fin de matinée",
        icon: "picnic",
        title: "Retour de noces",
        description:
          "Venez avec le maillot de votre équipe fétiche, tous sports confondus. Le reste est une surprise !",
        place: venue,
      },
    ],
  },
];

export const practicalInfo = [
  {
    title: "Hébergement",
    text: "Une partie d'entre vous dormira au manoir : nous vous contacterons personnellement. Pour les autres, nous partagerons une sélection d'hébergements à proximité de Brest et Guipavas.",
  },
  {
    title: "Dress code",
    text: "Venez comme vous aimez vous habiller pour les grandes occasions. Pour ceux qui cherchent une idée, les couleurs de ce site sont une jolie source d'inspiration.",
  },
  {
    title: "Photo d'enfance",
    text: "Envoyez-nous une photo de vous petit avant le jour J : promis, nous en ferons bon usage !",
  },
  {
    title: "Cadeaux",
    text: "Votre présence est notre plus beau cadeau. Pour ceux qui le souhaitent, une urne sera à disposition pendant la soirée.",
  },
];
