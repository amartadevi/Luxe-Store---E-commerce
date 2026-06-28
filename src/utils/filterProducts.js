export const filterProducts = (products, { category, priceRange, size, color, rating }) => {
  return products.filter((product) => {
    // Category filter (handles custom categories + Sale tag filter)
    if (category && category !== 'All') {
      if (category === 'Sale') {
        if (!product.isSale) return false;
      } else if (product.category.toLowerCase() !== category.toLowerCase()) {
        return false;
      }
    }
    
    // Price filter
    if (priceRange) {
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false;
      }
    }
    
    // Size filter
    if (size && size !== 'All') {
      if (!product.sizes.includes(size)) return false;
    }
    
    // Color filter
    if (color && color !== 'All') {
      const hasColor = product.colors.some(c => c.name.toLowerCase() === color.toLowerCase());
      if (!hasColor) return false;
    }
    
    // Rating filter (minimum rating check)
    if (rating && rating > 0) {
      if (product.rating.rate < rating) return false;
    }
    
    return true;
  });
};

export default filterProducts;
