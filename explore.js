// Car exploration functionality
function initCarBookings() {
    // Initialize car filtering
    initCarFilters();
    
    // Setup "Book Now" buttons
    document.querySelectorAll('.btn-cart, .btn-details').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const carCard = this.closest('.car-card, .product-card');
            const carId = carCard ? carCard.dataset.id : '1'; // Default if no ID
            
            if (this.classList.contains('btn-details')) {
                showCarDetails(carCard);
            } else {
                bookCar(carId);
            }
        });
    });
    
    // Initialize quick view buttons
    document.querySelectorAll('.quickview-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const carCard = this.closest('.car-card');
            showQuickView(carCard);
        });
    });
}

// Car filtering functionality
function initCarFilters() {
    const applyFiltersBtn = document.querySelector('.apply-filters-btn');
    const clearFiltersBtn = document.querySelector('.clear-filters');
    const carCards = document.querySelectorAll('.car-card, .product-card');
    
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', function() {
            filterCars();
        });
    }
    
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function() {
            clearFilters();
        });
    }
    
    // Search functionality
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            filterCars();
        });
    }
    
    // Sort functionality
    const sortSelect = document.querySelector('.sort-by select');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortCars(this.value);
        });
    }
    
    // View toggle (grid/list)
    const viewToggle = document.querySelectorAll('.view-toggle button');
    if (viewToggle.length) {
        viewToggle.forEach(button => {
            button.addEventListener('click', function() {
                viewToggle.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                const carsContainer = document.querySelector('.cars-grid');
                if (carsContainer) {
                    carsContainer.classList.toggle('list-view', this.classList.contains('list-view'));
                }
            });
        });
    }
}

function filterCars() {
    const searchTerm = document.querySelector('.search-input').value.toLowerCase();
    const selectedTypes = Array.from(document.querySelectorAll('.filter-group[data-filter="type"] input[type="checkbox"]:checked')).map(cb => cb.value);
    const selectedBrands = Array.from(document.querySelectorAll('.filter-group[data-filter="brand"] input[type="checkbox"]:checked')).map(cb => cb.value);
    const minPrice = parseInt(document.querySelector('.min-price').value) || 0;
    const maxPrice = parseInt(document.querySelector('.max-price').value) || Infinity;
    const minYear = document.querySelector('.min-year').value || '1900';
    const maxYear = document.querySelector('.max-year').value || '2100';
    
    document.querySelectorAll('.car-card, .product-card').forEach(card => {
        const cardType = card.dataset.type;
        const cardBrand = card.dataset.brand;
        const cardPrice = parseInt(card.querySelector('.car-price').textContent.replace(/[^0-9]/g, '')) || 0;
        const cardYear = card.querySelector('.car-meta span:first-child')?.textContent.match(/\d{4}/)?.[0] || '2000';
        const cardTitle = card.querySelector('h3').textContent.toLowerCase();
        
        const matchesSearch = searchTerm === '' || cardTitle.includes(searchTerm);
        const matchesType = selectedTypes.length === 0 || selectedTypes.includes(cardType);
        const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(cardBrand);
        const matchesPrice = cardPrice >= minPrice && cardPrice <= maxPrice;
        const matchesYear = cardYear >= minYear && cardYear <= maxYear;
        
        if (matchesSearch && matchesType && matchesBrand && matchesPrice && matchesYear) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
    
    updateResultsCount();
}

function clearFilters() {
    // Uncheck all checkboxes
    document.querySelectorAll('.filter-options input[type="checkbox"]').forEach(cb => {
        cb.checked = false;
    });
    
    // Reset price range
    document.querySelector('.min-price').value = 0;
    document.querySelector('.max-price').value = 100000;
    document.querySelector('.min-range').value = 0;
    document.querySelector('.max-range').value = 100000;
    
    // Reset year selectors
    document.querySelector('.min-year').value = '';
    document.querySelector('.max-year').value = '2023';
    
    // Reset search
    document.querySelector('.search-input').value = '';
    
    // Reapply filters
    filterCars();
}

function sortCars(sortBy) {
    const carsContainer = document.querySelector('.cars-grid');
    if (!carsContainer) return;
    
    const carCards = Array.from(document.querySelectorAll('.car-card, .product-card'));
    
    carCards.sort((a, b) => {
        const aPrice = parseInt(a.querySelector('.car-price').textContent.replace(/[^0-9]/g, '')) || 0;
        const bPrice = parseInt(b.querySelector('.car-price').textContent.replace(/[^0-9]/g, '')) || 0;
        
        const aYear = a.querySelector('.car-meta span:first-child')?.textContent.match(/\d{4}/)?.[0] || '2000';
        const bYear = b.querySelector('.car-meta span:first-child')?.textContent.match(/\d{4}/)?.[0] || '2000';
        
        switch(sortBy) {
            case 'price-low': return aPrice - bPrice;
            case 'price-high': return bPrice - aPrice;
            case 'year-new': return bYear - aYear;
            case 'year-old': return aYear - bYear;
            default: return 0; // relevance (original order)
        }
    });
    
    // Reattach sorted cards
    carCards.forEach(card => carsContainer.appendChild(card));
}

function updateResultsCount() {
    const visibleCount = document.querySelectorAll('.car-card:not([style*="display: none"]), .product-card:not([style*="display: none"])').length;
    const totalCount = document.querySelectorAll('.car-card, .product-card').length;
    const countElement = document.querySelector('.results-count span');
    
    if (countElement) {
        countElement.textContent = `Showing ${visibleCount} of ${totalCount} available vehicles`;
    }
}

function bookCar(carId) {
    // In a real app, this would redirect to a booking page or show a modal
    showAlert('Booking functionality will be implemented soon!', 'success');
    
    // Example: Redirect to booking page with car ID
    // window.location.href = `booking.html?carId=${carId}`;
}

function showCarDetails(carCard) {
    // Get car data from the card
    const title = carCard.querySelector('h3').textContent;
    const price = carCard.querySelector('.car-price').textContent;
    const features = Array.from(carCard.querySelectorAll('.car-features span')).map(span => span.textContent);
    
    // In a real app, you might show a detailed modal or redirect to a details page
    const detailsMessage = `Details for ${title}:\nPrice: ${price}\nFeatures: ${features.join(', ')}`;
    showAlert(detailsMessage, 'success');
    
    // Example: Redirect to details page
    // const carId = carCard.dataset.id;
    // window.location.href = `details.html?id=${carId}`;
}

function initQuickViewModal() {
    const modal = document.getElementById('quickviewModal');
    if (!modal) return;
    
    // Close modal when clicking X or outside
    modal.querySelector('.close-modal').addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function showQuickView(carCard) {
    const modal = document.getElementById('quickviewModal');
    if (!modal) return;
    
    // Get car data from the card
    const title = carCard.querySelector('h3').textContent;
    const price = carCard.querySelector('.car-price').textContent;
    const year = carCard.querySelector('.car-meta span:first-child')?.textContent.match(/\d{4}/)?.[0] || 'N/A';
    const mileage = carCard.querySelector('.car-meta span:nth-child(2)')?.textContent || 'N/A';
    const fuelType = carCard.querySelector('.car-meta span:nth-child(3)')?.textContent || 'N/A';
    const features = Array.from(carCard.querySelectorAll('.car-features span')).map(span => span.textContent);
    
    // Populate modal with data
    modal.querySelector('#modalCarTitle').textContent = title;
    modal.querySelector('#modalCarPrice').textContent = price;
    modal.querySelector('#modalCarYear').textContent = year;
    modal.querySelector('#modalCarMileage').textContent = mileage;
    modal.querySelector('#modalCarFuel').textContent = fuelType;
    
    // Create features list
    const featuresList = modal.querySelector('#modalCarFeatures');
    featuresList.innerHTML = '';
    features.forEach(feature => {
        const li = document.createElement('li');
        li.innerHTML = `<i class="fas fa-check"></i> ${feature}`;
        featuresList.appendChild(li);
    });
    
    // Show modal
    modal.style.display = 'block';
}