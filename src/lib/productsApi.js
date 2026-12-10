import { supabase } from './supabase';
import { defaultProducts } from '../data/productCatalogue';

export function normalizeProduct(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    price: Number(row.price),
    unit: row.unit,
    image: row.image,
    stock: Number(row.stock),
  };
}

export async function fetchProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('id, name, category, price, unit, image, stock')
    .order('id', { ascending: true });

  if (error) throw error;
  return (data ?? []).map(normalizeProduct);
}

export async function createProduct(product) {
  const { data, error } = await supabase
    .from('products')
    .insert([product])
    .select('id, name, category, price, unit, image, stock');

  if (error) throw error;
  if (!data || data.length === 0) {
    throw new Error('Product was not created. Check Supabase permissions.');
  }
  return normalizeProduct(data[0]);
}

export async function updateProduct(id, changes) {
  const { data, error } = await supabase
    .from('products')
    .update(changes)
    .eq('id', id)
    .select('id, name, category, price, unit, image, stock');

  if (error) throw error;
  if (!data || data.length === 0) {
    throw new Error('Product could not be updated. Check Supabase permissions or refresh.');
  }
  return normalizeProduct(data[0]);
}

export async function deleteProduct(id) {
  const { data, error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)
    .select('id');

  if (error) throw error;
  if (!data || data.length === 0) {
    throw new Error('Product could not be deleted. Check Supabase permissions or refresh.');
  }
}

export async function resetProductsToDefault() {
  const { error: upsertError } = await supabase
    .from('products')
    .upsert(defaultProducts, { onConflict: 'id' })
    .select('id');

  if (upsertError) throw upsertError;

  const defaultIds = defaultProducts.map((p) => p.id);
  const { error: cleanupError } = await supabase
    .from('products')
    .delete()
    .not('id', 'in', `(${defaultIds.join(',')})`);

  if (cleanupError) throw cleanupError;
}
