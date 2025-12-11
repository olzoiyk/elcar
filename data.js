// Electric cars database: an array of car objects
const electricCars = [
    {
        id: 1,                       // Unique ID for this car
        make: "Tesla",               // Brand
        model: "Model S",            // Model name
        year: 2024,                  // Model year
        price: 94990,                // Price in USD (number)
        range: 516,                  // Range in km
        acceleration: 3.1,           // 0-100 km/h time in seconds
        topSpeed: 200,               // Top speed in km/h
        batteryCapacity: 100,        // Battery capacity in kWh
        rimSize: "19-21",            // Rim size range in inches (string)
        dimensions: {                // Nested object for size and weight
            length: 4970,            // Length in mm
            width: 1964,             // Width in mm
            height: 1445,            // Height in mm
            wheelbase: 2960,         // Wheelbase in mm
            weight: 2162             // Weight in kg
        },
        features: ["Autopilot", "Premium Interior", "Air Suspension"], // List of features
        efficiency: 5.8,             // Energy consumption (kWh/100 km)
        chargingTime: 30,            // Time from 10–80% in minutes
        drivetrain: "AWD",           // AWD / RWD / FWD
        wheelDrive: "Four-Wheel Drive", // More human-readable drive type
        seating: 5                   // Number of seats
    },
    {
        id: 2,
        make: "Tesla",
        model: "Model 3",
        year: 2024,
        price: 47740,
        range: 448,
        acceleration: 4.4,
        topSpeed: 162,
        batteryCapacity: 75,
        rimSize: "18-19",
        dimensions: {
            length: 4694,
            width: 1849,
            height: 1443,
            wheelbase: 2875,
            weight: 1844
        },
        features: ["Autopilot", "Glass Roof", "Premium Audio"],
        efficiency: 5.2,
        chargingTime: 25,
        drivetrain: "RWD",
        wheelDrive: "Rear-Wheel Drive",
        seating: 5
    },
    {
        id: 3,
        make: "BMW",
        model: "iX",
        year: 2024,
        price: 87100,
        range: 425,
        acceleration: 4.6,
        topSpeed: 200,
        batteryCapacity: 111.5,
        rimSize: "20-22",
        dimensions: {
            length: 4953,
            width: 1967,
            height: 1695,
            wheelbase: 3000,
            weight: 2510
        },
        features: ["Air Suspension", "Panoramic Roof", "Harman Kardon Audio"],
        efficiency: 6.1,
        chargingTime: 35,
        drivetrain: "AWD",
        seating: 5
        // wheelDrive not set here -> will appear as "undefined" in some views,
        // which is fine for now but you could add e.g. wheelDrive: "All-Wheel Drive"
    },
    {
        id: 4,
        make: "BMW",
        model: "i4",
        year: 2024,
        price: 59400,
        range: 434,
        acceleration: 4.0,
        topSpeed: 190,
        batteryCapacity: 83.9,
        rimSize: "17-19",
        dimensions: {
            length: 4783,
            width: 1852,
            height: 1448,
            wheelbase: 2856,
            weight: 2050
        },
        features: ["Sport Package", "Premium Sound", "Wireless Charging"],
        efficiency: 5.7,
        chargingTime: 31,
        drivetrain: "AWD",
        seating: 5
    },
    {
        id: 5,
        make: "Audi",
        model: "e-tron GT",
        year: 2024,
        price: 106900,
        range: 405,
        acceleration: 3.3,
        topSpeed: 245,
        batteryCapacity: 93.4,
        rimSize: "19-21",
        dimensions: {
            length: 4989,
            width: 1964,
            height: 1396,
            wheelbase: 2900,
            weight: 2347
        },
        features: ["Matrix LED", "Air Suspension", "Bang & Olufsen Audio"],
        efficiency: 6.8,
        chargingTime: 23,
        drivetrain: "AWD",
        seating: 4
    },
    {
        id: 6,
        make: "Mercedes",
        model: "EQS",
        year: 2024,
        price: 104400,
        range: 547,
        acceleration: 4.3,
        topSpeed: 210,
        batteryCapacity: 107.8,
        rimSize: "19-22",
        dimensions: {
            length: 5216,
            width: 1926,
            height: 1512,
            wheelbase: 3210,
            weight: 2585
        },
        features: ["MBUX Hyperscreen", "Air Suspension", "Burmester Audio"],
        efficiency: 5.5,
        chargingTime: 31,
        drivetrain: "AWD",
        seating: 5
    },
    {
        id: 7,
        make: "Porsche",
        model: "Taycan",
        year: 2024,
        price: 86700,
        range: 407,
        acceleration: 3.0,
        topSpeed: 260,
        batteryCapacity: 93.4,
        rimSize: "19-21",
        dimensions: {
            length: 4963,
            width: 1966,
            height: 1378,
            wheelbase: 2900,
            weight: 2305
        },
        features: ["Sport Chrono", "Air Suspension", "Bose Audio"],
        efficiency: 6.7,
        chargingTime: 22,
        drivetrain: "AWD",
        seating: 4
    },
    {
        id: 8,
        make: "Lucid",
        model: "Air Dream",
        year: 2024,
        price: 169000,
        range: 580,
        acceleration: 2.5,
        topSpeed: 270,
        batteryCapacity: 118,
        rimSize: "19-21",
        dimensions: {
            length: 4975,
            width: 1939,
            height: 1410,
            wheelbase: 2960,
            weight: 2360
        },
        features: ["Glass Canopy", "21-Speaker Audio", "Massage Seats"],
        efficiency: 4.8,
        chargingTime: 20,
        drivetrain: "AWD",
        seating: 5
    },
    {
        id: 9,
        make: "Ford",
        model: "Mustang Mach-E",
        year: 2024,
        price: 50800,
        range: 434,
        acceleration: 4.8,
        topSpeed: 180,
        batteryCapacity: 98.8,
        rimSize: "18-20",
        dimensions: {
            length: 4713,
            width: 1881,
            height: 1624,
            wheelbase: 2984,
            weight: 2218
        },
        features: ["SYNC 4A", "Panoramic Roof", "B&O Audio"],
        efficiency: 6.3,
        chargingTime: 38,
        drivetrain: "AWD",
        seating: 5
    },
    {
        id: 10,
        make: "Hyundai",
        model: "IONIQ 6",
        year: 2024,
        price: 46615,
        range: 520,
        acceleration: 5.1,
        topSpeed: 185,
        batteryCapacity: 77.4,
        rimSize: "18-20",
        dimensions: {
            length: 4855,
            width: 1880,
            height: 1495,
            wheelbase: 2950,
            weight: 1875
        },
        features: ["Vehicle-to-Load", "Digital Side Mirrors", "Bose Audio"],
        efficiency: 4.2,
        chargingTime: 18,
        drivetrain: "RWD",
        seating: 5
    },
    {
        id: 11,
        make: "Rivian",
        model: "R1T",
        year: 2024,
        price: 75900,
        range: 420,
        acceleration: 3.0,
        topSpeed: 201,
        batteryCapacity: 135,
        rimSize: "20-22",
        dimensions: {
            length: 5514,
            width: 2018,
            height: 1953,
            wheelbase: 3075,
            weight: 3175
        },
        features: ["Tank Turn", "Air Suspension", "Towing Package"],
        efficiency: 8.9,
        chargingTime: 40,
        drivetrain: "AWD",
        seating: 5
    },
    {
        id: 12,
        make: "Volkswagen",
        model: "ID.4",
        year: 2024,
        price: 42515,
        range: 402,
        acceleration: 5.4,
        topSpeed: 160,
        batteryCapacity: 82,
        rimSize: "18-20",
        dimensions: {
            length: 4584,
            width: 1852,
            height: 1612,
            wheelbase: 2766,
            weight: 2124
        },
        features: ["IQ.Drive", "Panoramic Roof", "Harman Kardon Audio"],
        efficiency: 5.8,
        chargingTime: 36,
        drivetrain: "RWD",
        seating: 5
    }
];

// Helper function to get a sorted list of unique car makes
function getUniqueMakes() {
    // Map all cars to their make, put them in a Set to remove duplicates,
    // then spread back into an array and sort alphabetically.
    return [...new Set(electricCars.map(car => car.make))].sort();
}

// Helper function to filter cars based on multiple criteria
function filterCars(
    searchTerm = '', // text to match make or model
    make = '',       // selected make filter
    minRange = 0,    // minimum range in km
    maxPrice = Infinity, // maximum allowed price
    drivetrain = ''  // filter by drivetrain
) {
    return electricCars.filter(car => {
        // Check if search term matches make or model (case-insensitive)
        const matchesSearch = !searchTerm ||
            car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
            car.model.toLowerCase().includes(searchTerm.toLowerCase());

        // Match exact make if selected
        const matchesMake = !make || car.make === make;
        // Check if car range is >= required min
        const matchesRange = car.range >= minRange;
        // Check if price is <= selected max price
        const matchesPrice = car.price <= maxPrice;
        // Check drivetrain if filter is set
        const matchesDrivetrain = !drivetrain || car.drivetrain === drivetrain;

        // Only include car if all conditions are true
        return matchesSearch && matchesMake && matchesRange && matchesPrice && matchesDrivetrain;
    });
}

// Export for Node.js/CommonJS environments (not used in browser)
// This is harmless in normal browser usage.
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { electricCars, getUniqueMakes, filterCars };
}
