/**
 * Clients dont le logo figure sur l'accueil, dans l'ordre d'affichage.
 *
 * N'y entre qu'un client qui a donné son accord pour être cité. Les fichiers
 * sont les versions blanches des logos fournis par les clients, sur fond
 * transparent : le site est sombre uniquement.
 *
 * `width` et `height` sont les dimensions du fichier. `displayHeight` est la
 * hauteur d'affichage en pixels : elle varie d'un logo à l'autre pour qu'un
 * logo carré et un logo allongé pèsent autant à l'œil.
 */
type Client = {
  slug: string;
  name: string;
  logo: string;
  width: number;
  height: number;
  displayHeight: number;
};

export const CLIENTS: readonly Client[] = [
  {
    slug: "mon-espace-piscine",
    name: "Mon Espace Piscine",
    logo: "/clients/mon-espace-piscine.png",
    width: 472,
    height: 472,
    displayHeight: 84,
  },
  {
    slug: "easylinge",
    name: "Easylinge",
    logo: "/clients/easylinge.png",
    width: 660,
    height: 360,
    displayHeight: 72,
  },
  {
    slug: "vacuum-tech",
    name: "Vacuum Tech",
    logo: "/clients/vacuum-tech.svg",
    width: 486,
    height: 177,
    displayHeight: 44,
  },
];
