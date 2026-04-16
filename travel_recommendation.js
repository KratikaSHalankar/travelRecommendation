// travel_recommendation.js

let travelData = {};

// Fetch data from the JSON file
async function fetchTravelData() {
    try {
        const response = await fetch('travel_recommendation_api.json');
        if (!response.ok) {
            throw new Error('Failed to load travel data');
        }
        travelData = await response.json();
        console.log("Travel Data Loaded:", travelData); // For verification
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

// Display recommendations in the results section
function displayResults(items) {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = ""; // Clear previous results

    if (!items || items.length === 0) {
        resultsContainer.innerHTML = "<h3>No recommendations found.</h3>";
        return;
    }

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'recommendation-card';

        card.innerHTML = `
            <img src="${item.imageUrl}" alt="${item.name}" class="result-img">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
        `;

        resultsContainer.appendChild(card);
    });
}

// Handle search functionality
function handleSearch() {
    const input = document.getElementById('searchInput').value
        .toLowerCase()
        .trim();

    let results = [];

    if (input.includes('beach')) {
        results = travelData.beaches;
    } 
    else if (input.includes('temple')) {
        results = travelData.temples;
    } 
    else if (input.includes('country')) {
        // Extract cities from each country
        results = travelData.countries.flatMap(country =>
            country.cities.map(city => ({
                name: city.name,
                imageUrl: city.imageUrl,
                description: city.description
            }))
        );
    } 
    else {
        document.getElementById('results').innerHTML =
            "<h3>Please enter 'beach', 'temple', or 'country'.</h3>";
        return;
    }

    // Display at least two recommendations
    displayResults(results.slice(0, 2));
}

// Clear results and reset search input
function clearResults() {
    document.getElementById('results').innerHTML = "";
    document.getElementById('searchInput').value = "";
}

// Event listeners after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    fetchTravelData();

    document.getElementById('searchBtn')
        .addEventListener('click', handleSearch);

    document.getElementById('resetBtn')
        .addEventListener('click', clearResults);
});