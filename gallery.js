// Coin Data
const coinsData = [
    {
        id: 1,
        name: "Ancient Roman Gold Coin",
        description: "Authentic Roman gold coin from the 1st century AD",
        price: "$2,500",
        image: "https://images.unsplash.com/photo-1610375461365-dc3c5b3c3b3b?w=400&h=400&fit=crop",
        category: "gold",
        year: "1st Century AD",
        condition: "Excellent",
        material: "Gold",
        origin: "Roman Empire"
    },
    {
        id: 2,
        name: "Morgan Silver Dollar",
        description: "Rare 1878 Morgan silver dollar in excellent condition",
        price: "$1,200",
        image: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?w=400&h=400&fit=crop",
        category: "silver",
        year: "1878",
        condition: "Excellent",
        material: "Silver",
        origin: "United States"
    },
    {
        id: 3,
        name: "Greek Drachma",
        description: "Ancient Greek silver drachma from 400 BC",
        price: "$800",
        image: "https://images.unsplash.com/photo-1610375461365-dc3c5b3c3b3b?w=400&h=400&fit=crop",
        category: "ancient",
        year: "400 BC",
        condition: "Good",
        material: "Silver",
        origin: "Ancient Greece"
    },
    {
        id: 4,
        name: "Double Eagle Gold Coin",
        description: "Rare 1907 Saint-Gaudens Double Eagle",
        price: "$3,500",
        image: "https://images.unsplash.com/photo-1610375461365-dc3c5b3c3b3b?w=400&h=400&fit=crop",
        category: "gold",
        year: "1907",
        condition: "Mint State",
        material: "Gold",
        origin: "United States"
    },
    {
        id: 5,
        name: "Peace Dollar",
        description: "1922 Peace silver dollar in uncirculated condition",
        price: "$950",
        image: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?w=400&h=400&fit=crop",
        category: "silver",
        year: "1922",
        condition: "Uncirculated",
        material: "Silver",
        origin: "United States"
    },
    {
        id: 6,
        name: "Byzantine Solidus",
        description: "Medieval Byzantine gold solidus from the 10th century",
        price: "$1,800",
        image: "https://images.unsplash.com/photo-1610375461365-dc3c5b3c3b3b?w=400&h=400&fit=crop",
        category: "ancient",
        year: "10th Century",
        condition: "Very Good",
        material: "Gold",
        origin: "Byzantine Empire"
    },
    {
        id: 7,
        name: "Liberty Head Nickel",
        description: "Rare 1913 Liberty Head nickel, one of only 5 known",
        price: "$4,200",
        image: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?w=400&h=400&fit=crop",
        category: "rare",
        year: "1913",
        condition: "Excellent",
        material: "Nickel",
        origin: "United States"
    },
    {
        id: 8,
        name: "Walking Liberty Half Dollar",
        description: "1943 Walking Liberty half dollar in superb condition",
        price: "$750",
        image: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?w=400&h=400&fit=crop",
        category: "silver",
        year: "1943",
        condition: "Superb",
        material: "Silver",
        origin: "United States"
    },
    {
        id: 9,
        name: "Egyptian Ptolemaic Coin",
        description: "Ancient Egyptian coin from the Ptolemaic dynasty",
        price: "$1,500",
        image: "https://images.unsplash.com/photo-1610375461365-dc3c5b3c3b3b?w=400&h=400&fit=crop",
        category: "ancient",
        year: "300 BC",
        condition: "Good",
        material: "Bronze",
        origin: "Ancient Egypt"
    },
    {
        id: 10,
        name: "Krugerrand Gold Coin",
        description: "South African Krugerrand gold coin from 1967",
        price: "$2,100",
        image: "https://images.unsplash.com/photo-1610375461365-dc3c5b3c3b3b?w=400&h=400&fit=crop",
        category: "gold",
        year: "1967",
        condition: "Excellent",
        material: "Gold",
        origin: "South Africa"
    },
    {
        id: 11,
        name: "Mercury Dime",
        description: "Rare 1916-D Mercury dime in mint state",
        price: "$1,600",
        image: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?w=400&h=400&fit=crop",
        category: "rare",
        year: "1916",
        condition: "Mint State",
        material: "Silver",
        origin: "United States"
    },
    {
        id: 12,
        name: "Chinese Cash Coin",
        description: "Ancient Chinese cash coin from the Ming dynasty",
        price: "$300",
        image: "https://images.unsplash.com/photo-1610375461365-dc3c5b3c3b3b?w=400&h=400&fit=crop",
        category: "ancient",
        year: "1400s",
        condition: "Fair",
        material: "Bronze",
        origin: "China"
    }
];

// Gallery Class
class CoinGallery {
    constructor() {
        this.coins = [...coinsData];
        this.filteredCoins = [...coinsData];
        this.currentFilter = 'all';
        this.currentSort = 'name';
        this.searchTerm = '';
        this.init();
    }

    init() {
        this.renderCoins();
        this.bindEvents();
    }

    bindEvents() {
        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.filter;
                this.filterAndRender();
            });
        });

        // Search input
        document.getElementById('search-input').addEventListener('input', (e) => {
            this.searchTerm = e.target.value.toLowerCase();
            this.filterAndRender();
        });

        // Sort select
        document.getElementById('sort-select').addEventListener('change', (e) => {
            this.currentSort = e.target.value;
            this.filterAndRender();
        });
    }

    filterAndRender() {
        this.filteredCoins = this.coins.filter(coin => {
            const matchesFilter = this.currentFilter === 'all' || coin.category === this.currentFilter;
            const matchesSearch = coin.name.toLowerCase().includes(this.searchTerm) ||
                                coin.description.toLowerCase().includes(this.searchTerm) ||
                                coin.year.toLowerCase().includes(this.searchTerm);
            return matchesFilter && matchesSearch;
        });

        this.sortCoins();
        this.renderCoins();
    }

    sortCoins() {
        switch (this.currentSort) {
            case 'name':
                this.filteredCoins.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'price-low':
                this.filteredCoins.sort((a, b) => this.extractPrice(a.price) - this.extractPrice(b.price));
                break;
            case 'price-high':
                this.filteredCoins.sort((a, b) => this.extractPrice(b.price) - this.extractPrice(a.price));
                break;
            case 'year':
                this.filteredCoins.sort((a, b) => this.extractYear(a.year) - this.extractYear(b.year));
                break;
        }
    }

    extractPrice(priceString) {
        return parseFloat(priceString.replace('$', '').replace(',', ''));
    }

    extractYear(yearString) {
        // Handle different year formats
        const year = yearString.match(/\d+/);
        return year ? parseInt(year[0]) : 0;
    }

    renderCoins() {
        const grid = document.getElementById('coins-grid');
        
        if (this.filteredCoins.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 50px;">
                    <i class="fas fa-search" style="font-size: 3rem; color: #ccc; margin-bottom: 20px;"></i>
                    <h3 style="color: #666; margin-bottom: 10px;">No coins found</h3>
                    <p style="color: #999;">Try adjusting your search or filter criteria</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = this.filteredCoins.map(coin => `
            <div class="coin-card" data-id="${coin.id}" data-category="${coin.category}">
                <div class="coin-image">
                    <img src="${coin.image}" alt="${coin.name}">
                    <div class="coin-overlay">
                        <button class="btn-quick-view">Quick View</button>
                    </div>
                </div>
                <div class="coin-info">
                    <h3>${coin.name}</h3>
                    <p class="coin-description">${coin.description}</p>
                    <div class="coin-details">
                        <span class="coin-year">${coin.year}</span>
                        <span class="coin-condition">${coin.condition}</span>
                    </div>
                    <div class="coin-price">${coin.price}</div>
                    <button class="btn-add-cart">Add to Cart</button>
                </div>
            </div>
        `).join('');

        // Re-bind cart and quick view events
        this.bindCardEvents();
    }

    bindCardEvents() {
        // Add to cart buttons
        document.querySelectorAll('.btn-add-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const coinCard = e.target.closest('.coin-card');
                const coinId = coinCard.dataset.id;
                const coin = this.filteredCoins.find(c => c.id == coinId);
                
                if (coin) {
                    window.cart.addItem({
                        id: coin.id,
                        name: coin.name,
                        price: coin.price,
                        image: coin.image,
                        quantity: 1
                    });
                }
            });
        });

        // Quick view buttons
        document.querySelectorAll('.btn-quick-view').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const coinCard = e.target.closest('.coin-card');
                const coinId = coinCard.dataset.id;
                const coin = this.filteredCoins.find(c => c.id == coinId);
                
                if (coin) {
                    this.showQuickView(coin);
                }
            });
        });
    }

    showQuickView(coin) {
        const quickViewDetails = document.getElementById('quick-view-details');
        quickViewDetails.innerHTML = `
            <div style="padding: 30px;">
                <div style="display: flex; gap: 30px; margin-bottom: 30px;">
                    <img src="${coin.image}" alt="${coin.name}" style="width: 200px; height: 200px; object-fit: cover; border-radius: 10px;">
                    <div>
                        <h2 style="margin-bottom: 15px; color: #2c3e50;">${coin.name}</h2>
                        <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">${coin.description}</p>
                        <div style="font-size: 2rem; font-weight: 700; color: #f39c12; margin-bottom: 20px;">${coin.price}</div>
                        <button onclick="gallery.addToCartFromQuickView(${coin.id})" class="btn btn-primary" style="width: 100%;">Add to Cart</button>
                    </div>
                </div>
                <div style="border-top: 1px solid #eee; padding-top: 20px;">
                    <h3 style="margin-bottom: 15px; color: #2c3e50;">Coin Details</h3>
                    <ul style="list-style: none; padding: 0;">
                        <li style="margin-bottom: 10px;"><strong>Year:</strong> ${coin.year}</li>
                        <li style="margin-bottom: 10px;"><strong>Condition:</strong> ${coin.condition}</li>
                        <li style="margin-bottom: 10px;"><strong>Material:</strong> ${coin.material}</li>
                        <li style="margin-bottom: 10px;"><strong>Origin:</strong> ${coin.origin}</li>
                        <li style="margin-bottom: 10px;"><strong>Category:</strong> ${coin.category.charAt(0).toUpperCase() + coin.category.slice(1)}</li>
                    </ul>
                </div>
            </div>
        `;

        document.getElementById('quick-view-modal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    addToCartFromQuickView(coinId) {
        const coin = this.filteredCoins.find(c => c.id == coinId);
        if (coin) {
            window.cart.addItem({
                id: coin.id,
                name: coin.name,
                price: coin.price,
                image: coin.image,
                quantity: 1
            });
        }
    }
}

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.gallery = new CoinGallery();
}); 