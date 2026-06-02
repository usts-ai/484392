export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  badge?: string;
}

export interface Category {
  id: number;
  name: string;
  description: string;
  image: string;
  count: number;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  rating: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Marco Polo',
    description: 'Mélange signature aux notes fruitées et épicées, un voyage olfactif inoubliable.',
    price: 24.9,
    image: 'https://images.unsplash.com/photo-1556679333-ab7b1f2a2fd5?w=600&q=80',
    category: 'Thés parfumés',
    badge: 'Best-seller',
  },
  {
    id: 2,
    name: 'Thé des Lords',
    description: 'Assam et Ceylan en parfaite harmonie, puissant et raffiné.',
    price: 22.5,
    image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=600&q=80',
    category: 'Thés noirs',
  },
  {
    id: 3,
    name: 'Thé à la Française',
    description: 'Thé vert délicat aux notes florales, élégance parisienne pure.',
    price: 19.9,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&q=80',
    category: 'Thés verts',
    badge: 'Nouveau',
  },
  {
    id: 4,
    name: 'Thé des Moines',
    description: 'Thé blanc rare aux arômes subtils de fleurs blanches et de miel.',
    price: 28.0,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80',
    category: 'Thés blancs',
  },
  {
    id: 5,
    name: 'Casablanca',
    description: 'Thé vert à la menthe fraîche, rafraîchissant et authentique.',
    price: 18.5,
    image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&q=80',
    category: 'Thés parfumés',
  },
  {
    id: 6,
    name: 'Grand Jasmin Chun Feng',
    description: 'Thé vert jasminé de première récolte, floral et délicat.',
    price: 26.5,
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c046ca28?w=600&q=80',
    category: 'Thés verts',
    badge: 'Coup de coeur',
  },
];

export const categories: Category[] = [
  {
    id: 1,
    name: 'Thés noirs',
    description: 'Puissance et caractère',
    image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=800&q=80',
    count: 42,
  },
  {
    id: 2,
    name: 'Thés verts',
    description: 'Fraîcheur et légèreté',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&q=80',
    count: 38,
  },
  {
    id: 3,
    name: 'Thés parfumés',
    description: 'Créations uniques et envoûtantes',
    image: 'https://images.unsplash.com/photo-1556679333-ab7b1f2a2fd5?w=800&q=80',
    count: 56,
  },
  {
    id: 4,
    name: 'Infusions',
    description: 'Sans théine, tout en saveur',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80',
    count: 29,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sophie Martin',
    location: 'Lyon',
    text: 'Une sélection exceptionnelle de thés Mariages Frères. La livraison est rapide et le conditionnement soigné. Mon thé préféré depuis des années.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Pierre Dubois',
    location: 'Paris',
    text: 'Enfin une boutique en ligne qui comprend les amateurs de thé. Les conseils sont pertinents et les produits authentiques.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Marie Leclerc',
    location: 'Bordeaux',
    text: 'Le Marco Polo est une révélation. Interface magnifique et expérience d achat fluide. Je recommande vivement.',
    rating: 5,
  },
];

export const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Collections', href: '#collections' },
  { label: 'Produits', href: '#produits' },
  { label: 'Notre histoire', href: '#histoire' },
  { label: 'Contact', href: '#contact' },
];
