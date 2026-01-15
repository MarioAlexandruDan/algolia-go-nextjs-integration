'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, Button, Badge } from 'react-bootstrap';
import { Product } from '@/types/product';
import { useCartStore } from '@/store/cartStore';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
  };

  return (
    <Card className="h-100 product-card shadow-sm">
      <Link href={`/shop/${product.objectID}`} className="text-decoration-none">
        <div style={{ position: 'relative', height: '200px' }}>
          <Image
            src={product.imageUrl || '/placeholder.png'}
            alt={product.name}
            fill
            style={{ objectFit: 'cover' }}
            className="card-img-top"
          />
        </div>
      </Link>
      <Card.Body className="d-flex flex-column">
        <div className="mb-2">
          <Badge bg="secondary" className="me-2">{product.category}</Badge>
          {!product.inStock && <Badge bg="danger">Out of Stock</Badge>}
        </div>
        <Link href={`/shop/${product.objectID}`} className="text-decoration-none text-dark">
          <Card.Title className="h6">{product.name}</Card.Title>
        </Link>
        <Card.Text className="text-muted small text-truncate">
          {product.description}
        </Card.Text>
        <div className="mt-auto">
          <div className="d-flex align-items-center mb-2">
            <div className="star-rating me-2">
              {'★'.repeat(Math.round(product.rating))}
              {'☆'.repeat(5 - Math.round(product.rating))}
            </div>
            <small className="text-muted">({product.reviewCount})</small>
          </div>
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="mb-0 text-primary">${product.price.toFixed(2)}</h5>
            <Button
              variant="primary"
              size="sm"
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              <i className="bi bi-cart-plus me-1"></i>
              Add to Cart
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}
