// Get current product list from storage (not hardcoded)
function getCurrentProductList() {
  try {
    const products = JSON.parse(localStorage.getItem('shopProducts') || '[]');
    
    // If no products in storage, return empty array
    if (products.length === 0) {
      console.log('No products found in storage. Admin needs to add products.');
      return [];
    }
    
    // Format products for display
    return products.map(p => ({
      id: p.id,
      name: p.name,
      shortName: p.name,
      thumbnail: p.image,
      images: [p.image],
      colors: [],
      storages: [],
      sizes: [],
      variants: [{
        color: '',
        storage: '',
        size: '',
        mrp: p.mrp,
        sellingPrice: p.sellingPrice,
        discount: Math.round(((p.mrp - p.sellingPrice) / p.mrp) * 100)
      }],
      defaultVariant: { color: '', storage: '', size: '' },
      rating: p.rating || 4.0,
      reviews: p.reviews || 0,
      description: p.description || ''
    }));
  } catch (error) {
    console.error('Error loading products:', error);
    return [];
  }
}

// Export for use in HTML
window.getCurrentProductList = getCurrentProductList;