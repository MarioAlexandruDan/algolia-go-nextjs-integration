'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import ProductCard from './ProductCard';
import { Product } from '@/types/product';
import { Row, Col, Form, InputGroup, Button, Pagination as BSPagination } from 'react-bootstrap';
import { APIResponse, SearchResponse } from '@/types/api';

export default function ProductGrid() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [selectedFilters, setSelectedFilters] = useState<{ [key: string]: string[] }>({
    category: categoryParam ? [categoryParam] : [],
    brand: [],
    inStock: [],
  });

  // Fetch products from backend API
  const fetchProducts = async () => {
    setLoading(true);
    try {
      // Build filters string
      const filterParts: string[] = [];
      Object.entries(selectedFilters).forEach(([attribute, values]) => {
        if (values.length > 0) {
          const filterGroup = values.map(v => `${attribute}:"${v}"`).join(' OR ');
          filterParts.push(`(${filterGroup})`);
        }
      });
      const filtersString = filterParts.join(' AND ');

      const params = new URLSearchParams({
        q: searchQuery,
        page: page.toString(),
        hitsPerPage: '20',
      });
      if (filtersString) {
        params.append('filters', filtersString);
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/search/products?${params.toString()}`
      );
      const data: APIResponse<SearchResponse> = await response.json();

      if (data.success) {
        setResults(data.data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch products when search params change
  useEffect(() => {
    fetchProducts();
  }, [searchQuery, page, selectedFilters]);

  // Update filters from URL category param
  useEffect(() => {
    if (categoryParam) {
      setSelectedFilters(prev => ({
        ...prev,
        category: [categoryParam],
      }));
    }
  }, [categoryParam]);

  // Handle filter toggle
  const toggleFilter = (attribute: string, value: string) => {
    setSelectedFilters(prev => {
      const current = prev[attribute] || [];
      const updated = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      return { ...prev, [attribute]: updated };
    });
    setPage(0); // Reset to first page when filters change
  };

  // Handle search input
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(0);
    fetchProducts();
  };

  // Render filter group
  const renderFilterGroup = (title: string, attribute: string, facets?: { [value: string]: number }) => {
    if (!facets || Object.keys(facets).length === 0) return null;

    return (
      <div className="mb-4">
        <h6 className="mb-2">{title}</h6>
        <div className="list-unstyled">
          {Object.entries(facets).map(([value, count]) => (
            <Form.Check
              key={value}
              type="checkbox"
              id={`${attribute}-${value}`}
              label={
                <div className="d-flex align-items-center justify-content-between w-100">
                  <span>{value === 'true' ? 'In Stock' : value === 'false' ? 'Out of Stock' : value}</span>
                  <span className="badge bg-secondary ms-2">{count}</span>
                </div>
              }
              checked={(selectedFilters[attribute] || []).includes(value)}
              onChange={() => toggleFilter(attribute, value)}
              className="mb-2"
            />
          ))}
        </div>
      </div>
    );
  };

  // Render pagination
  const renderPagination = () => {
    if (!results || results.nbPages <= 1) return null;

    const items = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(0, page - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(results.nbPages - 1, startPage + maxVisiblePages - 1);

    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(0, endPage - maxVisiblePages + 1);
    }

    items.push(
      <BSPagination.First key="first" onClick={() => setPage(0)} disabled={page === 0} />
    );
    items.push(
      <BSPagination.Prev key="prev" onClick={() => setPage(page - 1)} disabled={page === 0} />
    );

    for (let i = startPage; i <= endPage; i++) {
      items.push(
        <BSPagination.Item key={i} active={i === page} onClick={() => setPage(i)}>
          {i + 1}
        </BSPagination.Item>
      );
    }

    items.push(
      <BSPagination.Next
        key="next"
        onClick={() => setPage(page + 1)}
        disabled={page === results.nbPages - 1}
      />
    );
    items.push(
      <BSPagination.Last
        key="last"
        onClick={() => setPage(results.nbPages - 1)}
        disabled={page === results.nbPages - 1}
      />
    );

    return <BSPagination>{items}</BSPagination>;
  };

  return (
    <Row className="h-100" style={{ margin: 0 }}>
      <Col lg={3} className="h-100" style={{ overflowY: 'auto', paddingRight: '15px' }}>
        <div className="bg-light p-3 rounded">
          <h5 className="mb-3">Filters</h5>
          {results?.facets && (
            <>
              {renderFilterGroup('Category', 'category', results.facets.category)}
              {renderFilterGroup('Brand', 'brand', results.facets.brand)}
              {renderFilterGroup('Availability', 'inStock', results.facets.inStock)}
            </>
          )}
        </div>
      </Col>

      <Col lg={9} className="h-100 d-flex flex-column" style={{ overflowY: 'auto' }}>
        <div className="mb-4">
          <Form onSubmit={handleSearch}>
            <InputGroup size="lg">
              <Form.Control
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button variant="primary" type="submit">
                <i className="bi bi-search"></i>
              </Button>
            </InputGroup>
          </Form>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <>
            <Row>
              {results?.hits.map((hit: any) => {
                const product: Product = {
                  objectID: hit.objectID,
                  name: hit.name,
                  description: hit.description,
                  price: hit.price,
                  category: hit.category,
                  brand: hit.brand,
                  imageUrl: hit.imageUrl,
                  images: hit.images || [],
                  rating: hit.rating,
                  reviewCount: hit.reviewCount,
                  inStock: hit.inStock,
                  tags: hit.tags || [],
                  createdAt: hit.createdAt,
                };

                return (
                  <Col key={hit.objectID} xs={12} sm={6} md={4} lg={3} xl={2.4} className="mb-4">
                    <ProductCard product={product} />
                  </Col>
                );
              })}
            </Row>

            {results && results.hits.length === 0 && (
              <div className="text-center py-5">
                <i className="bi bi-search fs-1 text-muted"></i>
                <p className="text-muted mt-3">No products found</p>
              </div>
            )}

            <div className="d-flex justify-content-center mt-4">
              {renderPagination()}
            </div>
          </>
        )}
      </Col>
    </Row>
  );
}
