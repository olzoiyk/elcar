// Main application class that controls everything on the page
class ElectricCarApp {
    constructor() {
        // List of cars user wants to compare (max 3)
        this.compareList = [];

        // Object storing current filter values
        this.currentFilters = {
            search: '',       // current search text
            make: '',         // selected make
            minRange: 200,    // min range from slider
            maxPrice: Infinity, // max price from dropdown
            drivetrain: ''    // selected drivetrain
        };

        // Object to store modal DOM elements (will be filled in setupModal)
        this.modalElements = null;

        // Start the app (setup listeners, render initial list, etc.)
        this.init();
    }

    // Initialize app: called once in constructor
    init() {
        this.setupEventListeners();      // attach event listeners to UI controls
        this.populateMakeFilter();       // fill make dropdown based on data
        this.renderCars(electricCars);   // show all cars initially
        this.updateRangeValue();         // sync range slider value display
        this.setupModal();               // setup modal behavior (close, etc.)
    }

    // Attach all event listeners needed for the UI
    setupEventListeners() {
        // --- Search functionality ---
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');

        // When user clicks search button
        searchBtn.addEventListener('click', () => this.handleSearch());

        // When user presses Enter inside search input
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSearch();
        });

        // --- Filters functionality ---

        // Filter by make
        document.getElementById('makeFilter').addEventListener('change', (e) => {
            this.currentFilters.make = e.target.value; // update filter object
            this.applyFilters();                       // re-filter and re-render
        });

        // Range slider for minimum range
        const rangeFilter = document.getElementById('rangeFilter');
        rangeFilter.addEventListener('input', (e) => {
            this.currentFilters.minRange = parseInt(e.target.value); // store slider value
            this.updateRangeValue();   // update text value (e.g., "300 km")
            this.applyFilters();       // re-filter list
        });

        // Max price dropdown
        document.getElementById('priceFilter').addEventListener('change', (e) => {
            // If value is empty, set maxPrice to Infinity (no limit)
            this.currentFilters.maxPrice = e.target.value ? parseInt(e.target.value) : Infinity;
            this.applyFilters();
        });

        // Drivetrain dropdown
        document.getElementById('drivetrainFilter').addEventListener('change', (e) => {
            this.currentFilters.drivetrain = e.target.value;
            this.applyFilters();
        });

        // --- Compare functionality ---

        // Clear comparison list when button is clicked
        document.getElementById('clearCompare').addEventListener('click', () => {
            this.clearCompare();
        });

        // --- Navigation links smooth scroll ---
        // Add smooth scrolling and guard for compare section
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault(); // prevent default anchor jump
                const target = e.target.getAttribute('href'); // e.g., "#cars" or "#compare"

                // If user clicks "Compare" but no cars are selected, show alert
                if (target === '#compare' && this.compareList.length === 0) {
                    alert('Add some cars to compare first!');
                    return;
                }

                // Scroll smoothly to the target section
                this.scrollToSection(target);
            });
        });
    }

    // Fill the "Make" filter dropdown with unique makes from data
    populateMakeFilter() {
        const makeFilter = document.getElementById('makeFilter');
        const makes = getUniqueMakes(); // from data.js helper

        // Create <option> for each make and append
        makes.forEach(make => {
            const option = document.createElement('option');
            option.value = make;
            option.textContent = make;
            makeFilter.appendChild(option);
        });
    }

    // Update the text next to the range slider to show current value
    updateRangeValue() {
        const rangeFilter = document.getElementById('rangeFilter');
        const rangeValue = document.getElementById('rangeValue');
        rangeValue.textContent = `${rangeFilter.value} km`;
    }

    // Handle search button click or Enter key
    handleSearch() {
        const searchInput = document.getElementById('searchInput');
        this.currentFilters.search = searchInput.value; // store search text
        this.applyFilters();                            // re-filter list
    }

    // Apply all filters by calling filterCars() and re-render list
    applyFilters() {
        const filteredCars = filterCars(
            this.currentFilters.search,
            this.currentFilters.make,
            this.currentFilters.minRange,
            this.currentFilters.maxPrice,
            this.currentFilters.drivetrain
        );

        // Re-render car cards with filtered list
        this.renderCars(filteredCars);
    }

    // Render car cards into the #carsContainer element
    renderCars(cars) {
        const container = document.getElementById('carsContainer');

        // If there are no cars matching filters, show message
        if (cars.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                    <h3 style="color: #64748b; margin-bottom: 1rem;">No cars found</h3>
                    <p style="color: #94a3b8;">Try adjusting your filters or search terms.</p>
                </div>
            `;
            return;
        }

        // Build HTML string for all car cards using createCarCard()
        container.innerHTML = cars.map(car => this.createCarCard(car)).join('');

        // After inserting HTML, attach event listeners to the new buttons

        cars.forEach(car => {
            // Compare button (add/remove from compare list)
            const compareBtn = document.getElementById(`compare-${car.id}`);
            compareBtn.addEventListener('click', () => this.toggleCompare(car));

            // Details button (open modal with car details)
            const detailsBtn = document.getElementById(`details-${car.id}`);
            detailsBtn.addEventListener('click', () => this.showCarDetails(car));
        });
    }

    // Create HTML for a single car card (returns a string)
    createCarCard(car) {
        // Check if this car is already in compare list
        const isInCompare = this.compareList.some(c => c.id === car.id);

        // Adjust button text and class based on compare state
        const compareButtonText = isInCompare ? 'Remove from Compare' : 'Add to Compare';
        const compareButtonClass = isInCompare ? 'btn btn-compare active' : 'btn btn-compare';

        return `
            <div class="car-card">
                <div class="car-header">
                    <div class="car-title">
                        <!-- Car title: Make + Model -->
                        <h4>${car.make} ${car.model}</h4>
                        <!-- Subtitle with year, wheel drive, seating -->
                        <p>${car.year} • ${car.wheelDrive || car.drivetrain || ''} • ${car.seating} seats</p>
                    </div>
                    <!-- Simple price formatting: 94,990 -->
                    <div class="car-price">${car.price.toLocaleString()}</div>
                </div>
                
                <!-- Main spec grid: range, acceleration, battery, rim size -->
                <div class="car-specs">
                    <div class="spec-item">
                        <span class="spec-value">${car.range}</span>
                        <span class="spec-label">Range (km)</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-value">${car.acceleration}s</span>
                        <span class="spec-label">0-100 km/h</span>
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
                
                <!-- Dimensions block -->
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
                    </div>
                </div>
                
                <!-- Buttons: compare + view details -->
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

    // Add or remove a car from compare list
    toggleCompare(car) {
        // Find index if car already exists in compare list
        const existingIndex = this.compareList.findIndex(c => c.id === car.id);

        if (existingIndex > -1) {
            // If found, remove it (user deselected it)
            this.compareList.splice(existingIndex, 1);
        } else {
            // If not found, add it (but respect max 3 limit)
            if (this.compareList.length >= 3) {
                alert('You can compare maximum 3 cars at a time.');
                return;
            }
            this.compareList.push(car);
        }

        // Update compare section UI
        this.updateCompareSection();
        // Re-render cars to update button styling (Add vs Remove)
        this.applyFilters();
    }

    // Update the compare section visibility and content
    updateCompareSection() {
        const compareSection = document.getElementById('compare');
        const compareContainer = document.getElementById('compareContainer');

        // If no cars to compare, hide the section
        if (this.compareList.length === 0) {
            compareSection.style.display = 'none';
            return;
        }

        // Show compare section
        compareSection.style.display = 'block';

        // Insert comparison cards for all cars in compareList
        compareContainer.innerHTML = this.compareList
            .map(car => this.createCompareCard(car))
            .join('');

        // When the first car is added, scroll down to the compare section
        if (this.compareList.length === 1) {
            this.scrollToSection('#compare');
        }
    }

    // Build HTML string for a comparison card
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
                        <span class="spec-label">0-100 km/h:</span>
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
                        <span class="spec-label">Charging (10-80%):</span>
                        <span class="spec-value">${car.chargingTime} min</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Wheel Drive:</span>
                        <span class="spec-value">${car.wheelDrive || car.drivetrain || ''}</span>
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

    // Clear all cars from compare list
    clearCompare() {
        this.compareList = [];       // reset array
        this.updateCompareSection(); // hide compare section
        this.applyFilters();         // re-render car cards to reset buttons
    }

    // Smoothly scroll to a target section (e.g., "#cars")
    scrollToSection(target) {
        const element = document.querySelector(target);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // --- Modal setup and control ---

    // Setup modal behavior: close on X, click outside, or Escape key
    setupModal() {
        // Get main modal element by its ID
        const modal = document.getElementById('carModal');
        // Get the X close button inside modal
        const closeBtn = modal.querySelector('.close');

        // Store all modal fields in an object for easy access later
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

        // When user clicks the X button, hide the modal
        closeBtn.addEventListener('click', () => this.hideModal());

        // When user clicks outside the modal content, also hide it
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.hideModal();
            }
        });

        // Close modal on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideModal();
            }
        });
    }

    // Show modal and fill it with car details
    showCarDetails(car) {
        const m = this.modalElements; // shorthand

        // Set modal title and general info
        m.title.textContent = `${car.make} ${car.model}`;
        m.make.textContent = car.make;
        m.model.textContent = car.model;
        m.year.textContent = car.year;
        m.price.textContent = formatPrice(car.price); // use helper to format as $xx,xxx
        m.seating.textContent = `${car.seating} seats`;
        m.wheelDrive.textContent = car.wheelDrive || car.drivetrain || '—';

        // Performance-related info
        m.range.textContent = `${car.range} km`;
        m.acceleration.textContent = `${car.acceleration} s`;
        m.topSpeed.textContent = `${car.topSpeed} km/h`;
        m.efficiency.textContent = `${car.efficiency} kWh/100 km`;

        // Battery & charging
        m.battery.textContent = `${car.batteryCapacity} kWh`;
        m.charging.textContent = `${car.chargingTime} min (10-80%)`;

        // Dimensions
        m.length.textContent = `${car.dimensions.length} mm`;
        m.width.textContent = `${car.dimensions.width} mm`;
        m.height.textContent = `${car.dimensions.height} mm`;
        m.wheelbase.textContent = `${car.dimensions.wheelbase} mm`;
        m.weight.textContent = `${car.dimensions.weight} kg`;
        m.rimSize.textContent = `${car.rimSize}"`;

        // Features: clear previous list and add tags for each feature
        m.featuresContainer.innerHTML = '';
        car.features.forEach(feature => {
            const span = document.createElement('span');
            span.className = 'feature-tag';
            span.textContent = feature;
            m.featuresContainer.appendChild(span);
        });

        // Finally, show the modal by changing display property
        m.modal.style.display = 'block';
    }

    // Hide modal (used by multiple event handlers)
    hideModal() {
        if (this.modalElements) {
            this.modalElements.modal.style.display = 'none';
        }
    }
}

// Additional CSS for compare specs injected via JS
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

// Create a <style> element and append the extra CSS rules to document head
const style = document.createElement('style');
style.textContent = additionalCSS;
document.head.appendChild(style);

// Initialize the app once the DOM has fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create a new instance of our app class
    new ElectricCarApp();
});

// --- Utility functions (extra helpers) ---

// Format price as nice currency like "$94,990"
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0
    }).format(price);
}

// Calculate an efficiency score (0–100) based on kWh/100km
function calculateEfficiencyScore(car) {
    // Lower kWh/100km is better
    const maxEfficiency = 10; // 10 is "bad"
    const minEfficiency = 4;  // 4 is "excellent"

    const normalized = Math.max(
        0,
        Math.min(
            100,
            ((maxEfficiency - car.efficiency) / (maxEfficiency - minEfficiency)) * 100
        )
    );

    return Math.round(normalized);
}

// Simple performance rating (0–100) combining acceleration, top speed, and range
function getPerformanceRating(car) {
    let score = 0;

    // Acceleration contribution (lower time = better)
    if (car.acceleration <= 3) score += 40;
    else if (car.acceleration <= 4) score += 30;
    else if (car.acceleration <= 5) score += 20;
    else score += 10;

    // Top speed contribution
    if (car.topSpeed >= 250) score += 40;
    else if (car.topSpeed >= 200) score += 30;
    else if (car.topSpeed >= 180) score += 20;
    else score += 10;

    // Range bonus contribution
    if (car.range >= 500) score += 20;
    else if (car.range >= 400) score += 10;

    // Cap score at 100
    return Math.min(100, score);
}
