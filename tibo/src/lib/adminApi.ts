const API_BASE = 'http://localhost/tibo/tibo/api/index.php';
const ADMIN_KEY = 'Interface-12%';

type UpdateProductPayload = {
  slug: string;
  [key: string]: unknown;
};

export async function updateProduct(payload: UpdateProductPayload) {
  const res = await fetch(`${API_BASE}?path=admin/product`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-ADMIN-KEY': ADMIN_KEY,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Update product failed');
  return res.json();
}

export async function updateStock(variant_id: number, size_label: string, stock_qty: number) {
  const res = await fetch(`${API_BASE}?path=admin/stock`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-ADMIN-KEY': ADMIN_KEY,
    },
    body: JSON.stringify({ variant_id, size_label, stock_qty }),
  });
  return res.json();
}