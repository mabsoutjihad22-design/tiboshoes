import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Link } from "react-router-dom";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CheckCircle2, CalendarDays } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { createOrder } from "@/lib/api";

const formSchema = z.object({
  fullName: z.string().min(2, "Le nom complet doit contenir au moins 2 caractères"),
  phoneNumber: z.string().min(10, "Numéro de téléphone invalide"),
  deliveryAddress: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface OrderFormProps {
  selectedSize: string;
  selectedColor: string;
  productName: string;
  price: string;
  variantCode?: string;
  sheetsEndpoint?: string;
  onOrderComplete?: () => void;
  // Nouveaux props pour la DB
  productId?: number;
  variantId?: number;
}

export const OrderForm = ({
  selectedSize,
  selectedColor,
  productName,
  price,
  variantCode,
  sheetsEndpoint,
  onOrderComplete,
  productId,
  variantId,
}: OrderFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const submittingRef = useRef(false);
  const { toast } = useToast();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isUnavailableOpen, setIsUnavailableOpen] = useState(false);
  const { addToCart } = useCart();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      phoneNumber: "",
      deliveryAddress: "",
    },
  });

  async function sendWhatsAppNotification(order: {
    Nom: string;
    Téléphone: string;
    Adresse: string;
    Produit: string;
    Couleur: string;
    Taille: string;
    Prix: string;
  }) {
    const message =
      `Nouvelle commande confirmée ✅\n` +
      `Produit: ${order.Produit}\n` +
      `Couleur: ${order.Couleur}\n` +
      `Taille: ${order.Taille}\n` +
      `Montant: ${order.Prix} Dh\n` +
      `Client: ${order.Nom}\n` +
      `Téléphone: ${order.Téléphone}\n` +
      (order.Adresse ? `Adresse: ${order.Adresse}\n` : ``) +
      `Source: ${typeof window !== 'undefined' ? window.location.href : ''}`;

    const recipients = [
      "212679630586",
      "212661219104",
      "212708029451",
    ];

    try {
      await fetch("/whatsapp.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, recipients }),
      });
    } catch (e) {
      console.warn("WhatsApp notification échouée:", e);
    }
  }

  async function playBeep() {
    try {
      const AudioCtx = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 880;
      osc.connect(gain);
      gain.connect(ctx.destination);
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.6, ctx.currentTime + 0.01);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      await new Promise((r) => setTimeout(r, 300));
      ctx.close();
    } catch {}
  }

  const onSubmit = async (data: FormData) => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setIsLoading(true);

    try {
      const numericPrice = parseFloat(String(price).replace(/[^\d.]/g, '')) || 0;
      const orderData = {
        Nom: data.fullName,
        Téléphone: data.phoneNumber,
        Adresse: data.deliveryAddress || "",
        Produit: productName,
        Couleur: selectedColor,
        Taille: selectedSize,
        Prix: String(numericPrice),
        Variante: variantCode || "",
      };

      // ── SAUVEGARDE EN BASE DE DONNÉES ──────────────────────
      if (productId && variantId) {
        try {
          const dbResult = await createOrder({
            customer_name: data.fullName,
            phone: data.phoneNumber,
            delivery_address: data.deliveryAddress || "",
            items: [{
              product_id: productId,
              variant_id: variantId,
              variant_code: variantCode || "",
              product_name: productName,
              size_label: selectedSize,
              unit_price: numericPrice,
              quantity: 1,
            }],
          });
          if (dbResult.ok) {
            console.log('[DB] Commande sauvegardée:', dbResult.order_number);
          } else {
            console.warn('[DB] Erreur sauvegarde:', dbResult.error);
          }
        } catch (e) {
          console.warn('[DB] Sauvegarde échouée (non bloquant):', e);
        }
      }
      // ──────────────────────────────────────────────────────

      const purchaseEventId =
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random()}`;
      const leadEventId =
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random()}`;

      const url = typeof window !== 'undefined' ? window.location.href : '';
      const userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '';
      const now = Math.floor(Date.now() / 1000);
      const getCookie = (n: string) =>
        typeof document !== 'undefined'
          ? document.cookie.split('; ').find(r => r.startsWith(n + '='))?.split('=')[1]
          : undefined;
      let fbp = getCookie('_fbp');
      try {
        const pixelBlocked = !(typeof window !== 'undefined' && (window as any).fbq);
        if (pixelBlocked || !fbp) {
          const fallbackFbp = `fb.1.${Date.now()}.${Math.floor(Math.random() * 1e10)}`;
          const secureAttr = typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; secure' : '';
          document.cookie = `_fbp=${fallbackFbp}; path=/; max-age=7776000; samesite=lax${secureAttr}`;
          fbp = fallbackFbp;
        }
      } catch {}
      const fbc = (() => {
        const cookieFbc = getCookie('_fbc');
        if (cookieFbc) return cookieFbc;
        try {
          const fbclid = typeof window !== 'undefined' ? new URL(url).searchParams.get('fbclid') : null;
          if (fbclid) {
            const creationMs = Date.now();
            const newFbc = `fb.1.${creationMs}.${fbclid}`;
            const secureAttr = typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; secure' : '';
            document.cookie = `_fbc=${newFbc}; path=/; max-age=7776000; samesite=lax${secureAttr}`;
            return newFbc;
          }
        } catch {}
        return undefined;
      })();

      if (typeof window !== 'undefined' && (window as any).fbq) {
        (window as any).fbq('track', 'Purchase', {
          value: numericPrice,
          currency: 'MAD',
          content_name: productName,
          content_category: selectedColor,
        }, { eventID: purchaseEventId });
        (window as any).fbq('track', 'Lead', {
          content_name: productName,
          content_category: selectedColor,
        }, { eventID: leadEventId });
      }

      await fetch('/capi.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          events: [
            {
              event_name: 'Purchase',
              event_id: purchaseEventId,
              event_time: now,
              event_source_url: url,
              action_source: 'website',
              user_data: {
                ph: data.phoneNumber,
                client_user_agent: userAgent,
                fbp,
                fbc,
              },
              custom_data: {
                value: numericPrice,
                currency: 'MAD',
                content_name: productName,
                content_category: selectedColor,
              },
            },
            {
              event_name: 'Lead',
              event_id: leadEventId,
              event_time: now,
              event_source_url: url,
              action_source: 'website',
              user_data: {
                ph: data.phoneNumber,
                client_user_agent: userAgent,
                fbp,
                fbc,
              },
              custom_data: {
                content_name: productName,
                content_category: selectedColor,
              },
            },
          ],
        }),
      });

      const endpoint = sheetsEndpoint || "https://script.google.com/macros/s/AKfycbykTl5Q-hWSzvdKSbqAU0-NhrsjO3H5Qo3KadOdZbUnKbo3_AKb4i8SHoXSBFeibZh9qA/exec";
      await fetch(endpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      setIsConfirmOpen(true);

      addToCart({
        name: productName,
        size: selectedSize,
        color: selectedColor,
        price: price,
      });

      await sendWhatsAppNotification(orderData);
      await playBeep();

      toast({
        title: "Commande envoyée !",
        description: "Votre commande a été transmise avec succès. Nous vous contacterons bientôt.",
      });

      form.reset();
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur s'est produite lors de l'envoi de votre commande.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      setTimeout(() => (submittingRef.current = false), 3000);
    }
  };

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nom complet</FormLabel>
                <FormControl>
                  <Input placeholder="Votre nom et prénom" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Téléphone</FormLabel>
                <FormControl>
                  <Input placeholder="06XXXXXXXX" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="deliveryAddress"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Adresse de livraison (optionnelle)</FormLabel>
                <FormControl>
                  <Textarea placeholder="Adresse complète" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-700 hover:bg-green-800 text-white py-6 text-lg font-medium rounded-md transition-colors"
          >
            {isLoading ? "Envoi en cours..." : "Confirmer la commande"}
          </Button>
        </form>
      </Form>

      <Dialog open={isUnavailableOpen} onOpenChange={setIsUnavailableOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle>Variante indisponible</DialogTitle>
            <DialogDescription>
              Cette variante est indisponible, veillez svp choisir Noir ou Maron Nivec
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={isConfirmOpen} onOpenChange={(open) => {
        setIsConfirmOpen(open);
        if (!open && onOrderComplete) onOrderComplete();
      }}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-7 w-7 text-green-600" />
            </div>
            <DialogHeader>
              <DialogTitle className="text-xl">Commande confirmée !</DialogTitle>
              <DialogDescription>Merci pour votre confiance.</DialogDescription>
            </DialogHeader>
          </div>
          <div className="mt-4 rounded-xl border bg-muted/50 p-4">
            <div className="flex items-center justify-between">
              <span className="font-medium text-sm">Détails de la commande</span>
              <div className="flex items-center gap-2 text-muted-foreground text-xs">
                <CalendarDays className="h-4 w-4" />
                <span>Livraison estimée: 2 à 5 jours</span>
              </div>
            </div>
            <div className="mt-3 space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Produit</span>
                <span className="font-medium">{productName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Couleur</span>
                <span className="font-medium">{selectedColor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Taille</span>
                <span className="font-medium">{selectedSize}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Montant</span>
                <span className="font-medium">{price}</span>
              </div>
            </div>
          </div>
          <div className="mt-2 text-center">
            <Link to="/" className="text-sm font-medium text-blue-600 hover:underline">
              Retour à la page d'accueil
            </Link>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};