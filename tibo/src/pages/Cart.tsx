import { useState } from "react";
import { useCart, CartItem } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";

import bootBrownMain from "@/assets/boot-brown-main.jpg";
import bootBlackMain from "@/assets/boot-black-main.jpg";
import sneakerWhite from "@/assets/sneaker-white.jpg";
import sneakerBrown from "@/assets/sneaker-brown.jpg";
import sneakerGrey from "@/assets/sneaker-grey.jpg";
import sneakerNoirMain from "@/assets/sneaker-noir-main.png";

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice, cartCount } = useCart();
  const [isLoading, setIsLoading] = useState(false);

  // Résolution d'image par variante si l'image n'est pas fournie
  const resolveItemImage = (item: CartItem): string | undefined => {
    if (item.image) return item.image;
    const color = item.color.toLowerCase();
    switch (item.name) {
      case "Boots Classic":
        return color.includes("noir") ? bootBlackMain : bootBrownMain;
      case "Sneakers classics":
      case "Sneakers Classics":
        if (color.includes("noir")) return sneakerNoirMain;
        if (color.includes("blanc")) return sneakerWhite;
        if (color.includes("marron")) return sneakerBrown;
        if (color.includes("gris")) return sneakerGrey;
        return undefined;
      default:
        return undefined;
    }
  };
  const handleQuantityChange = (id: string, newQuantity: number) => {
    updateQuantity(id, newQuantity);
  };

  const handleRemoveItem = (id: string) => {
    removeFromCart(id);
  };

  if (cartItems.length === 0) {
    return (
      <>
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-16">
            <ShoppingBag className="mx-auto h-16 w-16 text-gray-400 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Votre panier est vide</h2>
            <p className="text-gray-600 mb-8">Découvrez nos produits et ajoutez-les à votre panier</p>
            <Link to="/">
              <Button size="lg">
                Découvrir nos produits
              </Button>
            </Link>
          </div>
        </div>
      </>
    );
  }

  const totalPrice = getTotalPrice();

  return (
    <>
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Mes commandes</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Liste des produits */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => {
              const imageSrc = resolveItemImage(item);
              return (
                <div key={item.id} className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                  <div className="flex items-center space-x-4">
                    {/* Photo du produit */}
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
                        {imageSrc ? (
                          <img 
                            src={imageSrc}
                            alt={item.name}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        ) : (
                          <ShoppingBag className="w-8 h-8 text-gray-400" />
                        )}
                      </div>
                    </div>

                    {/* Détails du produit */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 truncate">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        Taille: {item.size} | Couleur: {item.color}
                      </p>
                    </div>

                    {/* Prix */}
                    <div className="text-lg font-semibold text-gray-900">
                      {item.price}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Résumé de la commande */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg p-6 sticky top-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Résumé de la commande
              </h2>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    Sous-total ({cartCount} article{cartCount > 1 ? 's' : ''})
                  </span>
                  <span className="font-medium">
                    {totalPrice.toFixed(2).replace('.', ',')} Dh
                  </span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Livraison</span>
                  <span className="font-medium text-green-600">Gratuite</span>
                </div>
                
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total TTC</span>
                    <span className="text-blue-600">
                      {totalPrice.toFixed(2).replace('.', ',')} Dh
                    </span>
                  </div>
                </div>
              </div>

              <Link to="/">
                <Button 
                  className="w-full mb-4" 
                  size="lg"
                  disabled={isLoading}
                >
                  Continuer mes achats
                </Button>
              </Link>

              {/* Informations de livraison */}
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Livraison gratuite partout au Maroc</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Retours gratuits</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span>Livraison rapide 2-3 jours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;