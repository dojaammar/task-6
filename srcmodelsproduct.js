
let products = [
  {
    id: 1,
    name: "Laptop",
    price: 999.99,
    category: "Electronics",
    description: "High-performance laptop for programming"
  },
  {
    id: 2,
    name: "Mouse",
    price: 29.99,
    category: "Electronics",
    description: "Wireless computer mouse"
  },
  {
    id: 3,
    name: "Keyboard",
    price: 79.99,
    category: "Electronics",
    description: "Mechanical gaming keyboard"
  }
];

class ProductModel {
  static getAll() {
    return products;
  }

  static getById(id) {
    return products.find(p => p.id === id) || null;
  }

  static create(data) {
    const newId = products.length ? products[products.length - 1].id + 1 : 1;
    const newProduct = {
      id: newId,
      name: data.name || 'Unnamed',
      price: typeof data.price === 'number' ? data.price : parseFloat(data.price) || 0,
      category: data.category || '',
      description: data.description || ''
    };
    products.push(newProduct);
    return newProduct;
  }

  static update(id, data) {
    const idx = products.findIndex(p => p.id === id);
    if (idx === -1) return null;
    products[idx] = {
      id,
      name: data.name ?? products[idx].name,
      price: typeof data.price === 'number' ? data.price : parseFloat(data.price) ?? products[idx].price,
      category: data.category ?? products[idx].category,
      description: data.description ?? products[idx].description
    };
    return products[idx];
  }

  static delete(id) {
    const idx = products.findIndex(p => p.id === id);
    if (idx === -1) return false;
    products.splice(idx, 1);
    return true;
  }
}

module.exports = ProductModel;
