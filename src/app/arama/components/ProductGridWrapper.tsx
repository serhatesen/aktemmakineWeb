'use client';

import { Product } from '@/types';
import ProductGrid from './ProductGrid';

interface ProductGridWrapperProps {
  products: Product[];
}

export default function ProductGridWrapper({ products }: ProductGridWrapperProps) {
  return <ProductGrid products={products} />;
}
