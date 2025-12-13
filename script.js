// Main application class
class ElectricCarApp {
    constructor() {
        this.compareList = [];

        this.currentFilters = {
            search: '',
            make: '',
            drivetrain: '',
            minRange: null,
            maxRange: null,
            minBattery: null,
            maxBattery: null,
            minPrice: null,
            maxPrice: null
        };

        this.modalElements = null;

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.populateMakeFilter();
        this.setupFilterDefaultsFromData();
        this.renderCars(electricCars);
        this.setupModal();
    }

    setupEventListeners() {
        // Search
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');

        searchBtn.addEventListener('click', () => this.handleSearch());
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSearch();
        });

        // Make filter
        document.getElementById('makeFilter').addEventListener('change', (e) => {
            this.currentFilters.make = e.target.value;
            this.applyFilters();
        });

        // Drive type filter
        document.getElementById('drivetrainFilter').addEventListener('change', (e) => {
            this.currentFilters.drivetrain = e.target.value;
            this.applyFilters();
        });

        // Range min/max
        document.getElementById('minRangeInput').addEventListener('input', (e) => {
            const val = e.target.value;
            this.currentFilters.minRange = val === '' ? null : parseFloat(val);
            this.applyFilters();
        });

        document.getElementById('maxRangeInput').addEventListener('input', (e) => {
            const val = e.target.value;
            this.currentFilters.maxRange = val === '' ? null : parseFloat(val);
            this.applyFilters();
        });

        // Battery min/max
        document.getElementById('minBatteryInput').addEventListener('input', (e) => {
            const val = e.target.value;
            this.currentFilters.minBattery = val === '' ? null : parseFloat(val);
            this.applyFilters();
        });

        document.getElementById('maxBatteryInput').addEventListener('input', (e) => {
            const val = e.target.value;
            this.currentFilters.maxBattery = val === '' ? null : parseFloat(val);
            this.applyFilters();
        });

        // Price min/max
        document.getElementById('minPriceInput').addEventListener('input', (e) => {
            const val = e.target.value;
            this.currentFilters.minPrice = val === '' ? null : parseFloat(val);
            this.applyFilters();
        });

        document.getElementById('maxPriceInput').addEventListener('input', (e) => {
            const val = e.target.value;
            this.currentFilters.maxPrice = val === '' ? null : parseFloat(val);
            this.applyFilters();
        });

        // Clear compare
        document.getElementById('clearCompare').addEventListener('click', () => {
            this.clearCompare();
        });

        // Navigation
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = e.target.getAttribute('href');

                if (target === '#compare' && this.compareList.length === 0) {
                    alert('Add some cars to compare first!');
                    return;
                }
                this.scrollToSection(target);
            });
        });
    }

    setupFilterDefaultsFromData() {
        const rangeBounds = getRangeBounds();
        const batteryBounds = getBatteryBounds();
        const priceBounds = getPriceBounds();

        // Range
        const minRangeInput = document.getElementById('minRangeInput');
        const maxRangeInput = document.getElementById('maxRangeInput');
        minRangeInput.placeholder = rangeBounds.min;
        maxRangeInput.placeholder = rangeBounds.max;

        // Battery
        const minBatteryInput = document.getElementById('minBatteryInput');
        const maxBatteryInput = document.getElementById('maxBatteryInput');
        minBatteryInput.placeholder = batteryBounds.min.toFixed(1);
        maxBatteryInput.placeholder = batteryBounds.max.toFixed(1);

        // Price
        const minPriceInput = document.getElementById('minPriceInput');
        const maxPriceInput = document.getElementById('maxPriceInput');
        minPriceInput.placeholder = priceBounds.min;
        maxPriceInput.placeholder = priceBounds.max;
    }

    handleSearch() {
        const searchInput = document.getElementById('searchInput');
        this.currentFilters.search = searchInput.value;
        this.applyFilters();
    }

    applyFilters() {
        const filteredCars = filterCars(this.currentFilters);
        this.renderCars(filteredCars);
    }

    populateMakeFilter() {
        const makeFilter = document.getElementById('makeFilter');
        const makes = getUniqueMakes();
        makes.forEach(make => {
            const option = document.createElement('option');
            option.value = make;
            option.textContent = make;
            makeFilter.appendChild(option);
        });
    }

    renderCars(cars) {
        const container = document.getElementById('carsContainer');

        if (cars.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                    <h3 style="color: #64748b; margin-bottom: 1rem;">No cars found</h3>
                    <p style="color: #94a3b8;">Try adjusting your filters or search terms.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = cars.map(car => this.createCarCard(car)).join('');

        cars.forEach(car => {
            const compareBtn = document.getElementById(`compare-${car.id}`);
            compareBtn.addEventListener('click', () => this.toggleCompare(car));

            const detailsBtn = document.getElementById(`details-${car.id}`);
            detailsBtn.addEventListener('click', () => this.showCarDetails(car));
        });
    }

    createCarCard(car) {
        const isInCompare = this.compareList.some(c => c.id === car.id);
        const compareButtonText = isInCompare ? 'Remove from Compare' : 'Add to Compare';
        const compareButtonClass = isInCompare ? 'btn btn-compare active' : 'btn btn-compare';

        return `
            <div class="car-card">
                <div class="car-header">
                    <div class="car-title">
                        <h4>${car.make} ${car.model}</h4>
                        <p>${car.year} • ${car.wheelDrive || car.drivetrain} • ${car.seating} seats</p>
                    </div>
                    <div class="car-price">${car.price.toLocaleString()}</div>
                </div>

                <div class="car-specs">
                    <div class="spec-item">
                        <span class="spec-value">${car.range}</span>
                        <span class="spec-label">Range (km)</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-value">${car.acceleration}s</span>
                        <span class="spec-label">0–100 km/h</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-value">${car.batteryCapacity}</span>
                        <span class="spec-label">Battery (kWh)</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-value">${car.rimSize}"</span>
                        <span class="spec-label">Rim Size</span>
                    </div>
                </div>

                <div class="car-dimensions">
                    <h5>Dimensions (mm)</h5>
                    <div class="dimensions-grid">
                        <div class="dimension-item">
                            <strong>${car.dimensions.length}</strong><br>
                            <small>Length</small>
                        </div>
                        <div class="dimension-item">
                            <strong>${car.dimensions.width}</strong><br>
                            <small>Width</small>
                        </div>
                        <div class="dimension-item">
                            <strong>${car.dimensions.height}</strong><br>
                            <small>Height</small>
                        </div>
                        <div class="dimension-item">
                            <strong>${car.dimensions.weight}</strong><br>
                            <small>Weight (kg)</small>
                        </div>
                    </div>
                </div>

                

                <div class="car-actions">
                    <button id="compare-${car.id}" class="${compareButtonClass}">
                        ${compareButtonText}
                    </button>
                    <button id="details-${car.id}" class="btn btn-primary">
                        View Details
                    </button>
                </div>
            </div>
        `;
    }

    toggleCompare(car) {
        const existingIndex = this.compareList.findIndex(c => c.id === car.id);

        if (existingIndex > -1) {
            this.compareList.splice(existingIndex, 1);
        } else {
            if (this.compareList.length >= 3) {
                alert('You can compare maximum 3 cars at a time.');
                return;
            }
            this.compareList.push(car);
        }

        this.updateCompareSection();
        this.applyFilters();
    }

    updateCompareSection() {
        const compareSection = document.getElementById('compare');
        const compareContainer = document.getElementById('compareContainer');

        if (this.compareList.length === 0) {
            compareSection.style.display = 'none';
            return;
        }

        compareSection.style.display = 'block';
        compareContainer.innerHTML = this.compareList
            .map(car => this.createCompareCard(car))
            .join('');

        if (this.compareList.length === 1) {
            this.scrollToSection('#compare');
        }
    }

    createCompareCard(car) {
        return `
            <div class="car-card">
                <div class="car-header">
                    <div class="car-title">
                        <h4>${car.make} ${car.model}</h4>
                        <p>${car.year}</p>
                    </div>
                    <div class="car-price">${car.price.toLocaleString()}</div>
                </div>

                <div class="compare-specs">
                    <div class="spec-row">
                        <span class="spec-label">Range:</span>
                        <span class="spec-value">${car.range} km</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">0–100 km/h:</span>
                        <span class="spec-value">${car.acceleration}s</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Top Speed:</span>
                        <span class="spec-value">${car.topSpeed} km/h</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Battery:</span>
                        <span class="spec-value">${car.batteryCapacity} kWh</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Efficiency:</span>
                        <span class="spec-value">${car.efficiency} kWh/100km</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Charging (10–80%):</span>
                        <span class="spec-value">${car.chargingTime} min</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Drive Type:</span>
                        <span class="spec-value">${car.wheelDrive || car.drivetrain}</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Weight:</span>
                        <span class="spec-value">${car.dimensions.weight} kg</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Wheelbase:</span>
                        <span class="spec-value">${car.dimensions.wheelbase} mm</span>
                    </div>
                </div>
            </div>
        `;
    }

    clearCompare() {
        this.compareList = [];
        this.updateCompareSection();
        this.applyFilters();
    }

    scrollToSection(target) {
        const el = document.querySelector(target);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Modal logic
    setupModal() {
        const modal = document.getElementById('carModal');
        const closeBtn = modal.querySelector('.close');

        this.modalElements = {
            modal,
            closeBtn,
            title: document.getElementById('modalTitle'),
            make: document.getElementById('modalMake'),
            model: document.getElementById('modalModel'),
            year: document.getElementById('modalYear'),
            price: document.getElementById('modalPrice'),
            seating: document.getElementById('modalSeating'),
            wheelDrive: document.getElementById('modalWheelDrive'),
            range: document.getElementById('modalRange'),
            acceleration: document.getElementById('modalAcceleration'),
            topSpeed: document.getElementById('modalTopSpeed'),
            efficiency: document.getElementById('modalEfficiency'),
            battery: document.getElementById('modalBattery'),
            charging: document.getElementById('modalCharging'),
            length: document.getElementById('modalLength'),
            width: document.getElementById('modalWidth'),
            height: document.getElementById('modalHeight'),
            wheelbase: document.getElementById('modalWheelbase'),
            weight: document.getElementById('modalWeight'),
            rimSize: document.getElementById('modalRimSize'),
            featuresContainer: document.getElementById('modalFeatures')
        };

        closeBtn.addEventListener('click', () => this.hideModal());

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.hideModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideModal();
            }
        });
    }

    showCarDetails(car) {
        const m = this.modalElements;

        m.title.textContent = `${car.make} ${car.model}`;
        m.make.textContent = car.make;
        m.model.textContent = car.model;
        m.year.textContent = car.year;
        m.price.textContent = formatPrice(car.price);
        m.seating.textContent = `${car.seating} seats`;
        m.wheelDrive.textContent = car.wheelDrive || car.drivetrain;

        m.range.textContent = `${car.range} km`;
        m.acceleration.textContent = `${car.acceleration} s`;
        m.topSpeed.textContent = `${car.topSpeed} km/h`;
        m.efficiency.textContent = `${car.efficiency} kWh/100 km`;

        m.battery.textContent = `${car.batteryCapacity} kWh`;
        m.charging.textContent = `${car.chargingTime} min`;

        m.length.textContent = `${car.dimensions.length} mm`;
        m.width.textContent = `${car.dimensions.width} mm`;
        m.height.textContent = `${car.dimensions.height} mm`;
        m.wheelbase.textContent = `${car.dimensions.wheelbase} mm`;
        m.weight.textContent = `${car.dimensions.weight} kg`;
        m.rimSize.textContent = `${car.rimSize}"`;

        m.featuresContainer.innerHTML = '';
        car.features.forEach(feature => {
            const span = document.createElement('span');
            span.className = 'feature-tag';
            span.textContent = feature;
            m.featuresContainer.appendChild(span);
        });

        m.modal.style.display = 'block';
    }

    hideModal() {
        if (this.modalElements) {
            this.modalElements.modal.style.display = 'none';
        }
    }
}

// Extra CSS for compare specs injected dynamically
const additionalCSS = `
.compare-specs {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}
.spec-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 0;
    border-bottom: 1px solid #f1f5f9;
}
.spec-row:last-child {
    border-bottom: none;
}
.spec-row .spec-label {
    color: #64748b;
    font-size: 0.9rem;
}
.spec-row .spec-value {
    font-weight: 600;
    color: #1e293b;
}
`;

const styleTag = document.createElement('style');
styleTag.textContent = additionalCSS;
document.head.appendChild(styleTag);

// Utility: format price as currency
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0
    }).format(price);
}

// Start app
document.addEventListener('DOMContentLoaded', () => {
    new ElectricCarApp();
});
