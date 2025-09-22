import React, { useEffect, useState } from 'react';
import { Table, Container, Image, Spinner, Card, Row, Col } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import './ViewProduct.css';

export default function ViewProduct({ baseUrl }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const location = useLocation();
  const isListPage = location.pathname === "/view-product";

  useEffect(() => {
    fetchProducts();
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${baseUrl}/view`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const viewType = isListPage && !isMobile ? "list" : "grid";

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4 fw-bold">
        {viewType === "list" ? "Product List" : "Products"}
      </h2>

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : products.length === 0 ? (
        <p className="text-center text-muted">No products found.</p>
      ) : (
        <>
          {viewType === "list" && (
            <Table striped hover responsive className="shadow-sm rounded modern-table desktop-view">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product Name</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Category</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>
                      {p.imageBase64 ? (
                        <Image src={p.imageBase64} alt={p.productName} width={60} height={60} rounded />
                      ) : (
                        <span className="text-muted">No Image</span>
                      )}
                    </td>
                    <td className="fw-bold">{p.productName}</td>
                    <td className="text-muted">{p.description || '-'}</td>
                    <td>
                      <div className="price-badge">${p.price.toFixed(2)}</div>
                    </td>
                    <td>
                      <div className="quantity-badge">{p.quantity}</div>
                    </td>
                    <td>{p.category || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}

          {viewType === "grid" && (
            <Row xs={1} sm={2} md={3} lg={4} xl={5} className="g-4 mobile-view">
              {products.map((p) => (
                <Col key={p.id} className="d-flex">
                  <Card className="modern-card shadow-sm flex-fill">
                    {p.imageBase64 ? (
                      <Card.Img src={p.imageBase64} alt={p.productName} className="modern-card-img" />
                    ) : (
                      <div className="no-image">No Image</div>
                    )}
                    <Card.Body className="d-flex flex-column">
                      <Card.Title className="fw-bold modern-title">{p.productName}</Card.Title>
                      <Card.Text className="modern-description">{p.description || '-'}</Card.Text>
                      <div className="d-flex justify-content-between align-items-center mt-2">
                        <div className="price-badge">${p.price.toFixed(2)}</div>
                        <div className="quantity-badge">{p.quantity}</div>
                      </div>
                      <div className="modern-category">{p.category || '-'}</div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </>
      )}
    </Container>
  );
}

