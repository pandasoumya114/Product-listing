document.addEventListener('DOMContentLoaded', () => {
    const products = [
        { id: 1, name: 'Laptop', price: 1200, category: 'electronics', rating: 4.5 },
        { id: 2, name: 'The Great Gatsby', price: 15, category: 'books', rating: 4.8 },
        { id: 3, name: 'T-Shirt', price: 25, category: 'clothing', rating: 4.2 },
        { id: 4, name: 'Smartphone', price: 800, category: 'electronics', rating: 4.7 },
        { id: 5, name: '1984', price: 12, category: 'books', rating: 4.9 },
        { id: 6, name: 'Jeans', price: 50, category: 'clothing', rating: 4.1 },
    ];

    const productListDiv = document.getElementById('product-list');
    const categoryFilter = document.getElementById('category-filter');
    const sortBy = document.getElementById('sort-by');

    const renderProducts = (filteredAndSortedProducts) => {
        productListDiv.innerHTML = '';
        if (filteredAndSortedProducts.length === 0) {
            productListDiv.innerHTML = '<p>No products found.</p>';
            return;
        }

        filteredAndSortedProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <h3>${product.name}</h3>
                <p>Price: $${product.price}</p>
                <p>Category: ${product.category}</p>
                <p>Rating: ${product.rating} / 5</p>
            `;
            productListDiv.appendChild(productCard);
        });
    };

    const applyFiltersAndSort = () => {
        let filteredProducts = products;
        const selectedCategory = categoryFilter.value;
        const selectedSort = sortBy.value;

        // Filtering
        if (selectedCategory !== 'all') {
            filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
        }

        // Sorting
        if (selectedSort === 'price-asc') {
            filteredProducts.sort((a, b) => a.price - b.price);
        } else if (selectedSort === 'price-desc') {
            filteredProducts.sort((a, b) => b.price - a.price);
        } else if (selectedSort === 'rating') {
            filteredProducts.sort((a, b) => b.rating - a.rating);
        }

        renderProducts(filteredProducts);
    };

    categoryFilter.addEventListener('change', applyFiltersAndSort);
    sortBy.addEventListener('change', applyFiltersAndSort);

    // Initial render
    renderProducts(products);
});