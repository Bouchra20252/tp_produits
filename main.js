import { PRODUCTS } from "./data/products.js";
import { isExpired } from "./utils/data.js";

 // Afficher tous les produits
PRODUCTS.forEach((p) => console.log(p.name));
// Filtrer les produits expirés
const expired = PRODUCTS.filter(p => isExpired(p.expiryDate));
console.log("Produits expirés :", expired);

// Calculer la valeur totale du stock
const total = PRODUCTS.reduce(
  (somme, p) => somme + p.price * p.quantity,
  0
);
console.log("Valeur totale du stock :", total, "MAD");//les affiches
// Trouver les produits en promotion
const promo = PRODUCTS.filter(p => p.tags.includes("promo"));
console.log("Produits en promo :", promo.map(p => p.name));
// Trier les produits par prix croissant
const sorted = [...PRODUCTS].sort((a, b) => a.price - b.price);
console.log("Tri par prix croissant :", sorted.map(p => p.name));

// Ajouter un nouveau produit
const delay = (ms) => new Promise(res => setTimeout(res, ms));
//simuler une opération asynchrone
const addProduct = async (list, newP) => { // async est utilisé pour les opérations asynchrones
  await delay(300); // Simuler un délai de 300ms
  const id = Math.max(...list.map(p => p.id)) + 1; 
  return [...list, { id, ...newP }];
};
//utilisation de la fonction asynchrone pour ajouter un produit
const newList = await addProduct(PRODUCTS, {
  name: "Savon",
  category: "Hygiène",
  price: 5,
  quantity: 10,
  expiryDate: "2026-01-01",
  tags: ["hygiene"]
});

console.log("Après ajout :", newList.length, "produits");//affiche le nombre de produits apres l'ajout

