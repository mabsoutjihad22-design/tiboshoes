const API_BASE = 'http://localhost/tibo/tibo/api/index.php';

export async function apiFetch(path: string, options?: RequestInit) {
  const res = await fetch(`${API_BASE}?path=${path}`, options);
  return res.json();
}

// Récupérer le stock d'un produit
export async function getProductStock(slug: string) {
  const adminKey = 'Interface-12%';
  const res = await fetch(
    `${API_BASE}?path=admin/stock&slug=${slug}`,
    { headers: { 'X-ADMIN-KEY': adminKey } }
  );
  const data = await res.json();
  if (!data.ok) return [];
  return data.data as {
    variant_id: number;
    variant_name: string;
    code: string;
    size_label: string;
    stock_qty: number;
  }[];
}

// Créer une commande en DB
export async function createOrder(payload: {
  customer_name: string;
  phone: string;
  delivery_address: string;
  items: {
    product_id: number;
    variant_id: number;
    variant_code: string;
    product_name: string;
    size_label: string;
    unit_price: number;
    quantity: number;
  }[];
}) {
  const res = await fetch(`${API_BASE}?path=orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}