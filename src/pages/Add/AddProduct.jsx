import React, { useState, useRef } from 'react';
import { Form, Button, Container, Row, Col, Card, Image } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { assets } from '../../assets/assets';
import './AddProduct.css';

export default function AddProduct({ baseUrl }) {
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef();

  const categories = ['Product1', 'Product2', 'Product3'];

  // Inline validation
  const validateField = (name, value) => {
    let error = '';
    if (name === 'productName' && !value.trim()) {
      error = 'Product Name is required';
    }
    if (name === 'price') {
      const priceRegex = /^\d+(\.\d{1,2})?$/;
      if (!value) error = 'Price is required';
      else if (!priceRegex.test(value)) error = 'Enter valid price (max 2 decimals)';
    }
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validateForm = () => {
    validateField('productName', productName);
    validateField('price', price);
    return !errors.productName && !errors.price && productName && price;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const formData = new FormData();
    formData.append('ProductName', productName);
    formData.append('Price', price);
    formData.append('Description', description);
    formData.append('Quantity', quantity);
    formData.append('Category', category);
    if (imageFile) formData.append('Image', imageFile);

    try {
      const res = await fetch(`${baseUrl}/add`, { method: 'POST', body: formData });
      const data = await res.json();
      if (res.ok) {
        toast.success('Product created successfully!');
        setProductName('');
        setPrice('');
        setDescription('');
        setQuantity('');
        setCategory('');
        setImageFile(null);
        setErrors({});
      } else {
        toast.error(data.message || 'Error adding product.');
      }
    } catch (err) {
      console.error(err);
      toast.error('Server error!');
    }
  };

  const handleImageClick = () => fileInputRef.current.click();
  const handleFileChange = (e) => {
    if (e.target.files[0]) setImageFile(e.target.files[0]);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) setImageFile(e.dataTransfer.files[0]);
  };

  return (
    <Container className="form-container">
      <Row className="justify-content-center">
        <Col lg={8} md={10} sm={12}>
          <Card className="p-4 modern-card shadow-sm">
            <h2 className="text-center mb-4 fw-bold modern-heading">Add Product</h2>
            <Form onSubmit={handleSubmit}>
              {/* Upload */}
              <Form.Group className="mb-4 text-center">
                <div
                  className={`upload-area ${dragActive ? 'active' : ''}`}
                  onClick={handleImageClick}
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                >
                  {imageFile ? (
                    <Image
                      src={URL.createObjectURL(imageFile)}
                      alt="Preview"
                      className="upload-preview"
                      rounded
                    />
                  ) : (
                    <>
                      <Image src={assets.upload_area} alt="Upload" className="upload-icon" />
                      <p>Click or drag image here</p>
                    </>
                  )}
                </div>
                <Form.Control
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="d-none"
                />
              </Form.Group>

              {/* Product Name */}
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Product Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter product name"
                  value={productName}
                  onChange={(e) => {
                    setProductName(e.target.value);
                    validateField('productName', e.target.value);
                  }}
                  isInvalid={!!errors.productName}
                />
                <Form.Control.Feedback type="invalid">{errors.productName}</Form.Control.Feedback>
              </Form.Group>

              {/* Price */}
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Price</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter price (e.g. 99.99)"
                  value={price}
                  onChange={(e) => {
                    setPrice(e.target.value);
                    validateField('price', e.target.value);
                  }}
                  isInvalid={!!errors.price}
                />
                <Form.Control.Feedback type="invalid">{errors.price}</Form.Control.Feedback>
              </Form.Group>

              {/* Description */}
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Enter description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </Form.Group>

              {/* Category + Quantity */}
              <Row className="mb-3 g-3">
                <Col md={6} sm={12}>
                  <Form.Group>
                    <Form.Label className="fw-semibold">Category</Form.Label>
                    <Form.Select value={category} onChange={(e) => setCategory(e.target.value)} required>
                      <option value="">Select category</option>
                      {categories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6} sm={12}>
                  <Form.Group>
                    <Form.Label className="fw-semibold">Quantity</Form.Label>
                    <Form.Control
                      type="number"
                      placeholder="Enter quantity"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Button type="submit" className="w-100 gradient-btn fw-bold py-2">
                Submit
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
