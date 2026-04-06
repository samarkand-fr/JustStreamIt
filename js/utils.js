/**
 * utils.js – SHARED HELPER FUNCTIONS
 * 
 * This module contains generic utility functions used across multiple 
 * modules (main, ui, modal) to ensure a DRY (Don't Repeat Yourself) architecture.
 */

'use strict';

/**
 * SVG icon for the selected genre in the dropdown.
 */
const checkmarkSVG = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="4" fill="#00B900"/><path d="M10 15.172l-3.536-3.536 1.414-1.414L10 12.344l7.071-7.071 1.414 1.414L10 15.172z" fill="#ffffff"/></svg>`;

/**
 * Safely formats a value for display in the UI. 
 * Handles missing values and arrays (joins them with commas).
 * 
 * @param {string|Array|null} val - The raw value from the API.
 * @param {string} [fallback='N/A'] - The string to return if val is null or empty.
 * @returns {string} The display-ready string.
 */
function safe(val, fallback = 'N/A') {
    if (!val) return fallback;
    if (Array.isArray(val)) return val.length ? val.join(', ') : fallback;
    return val;
}

/**
 * Standardized sorting function used across the app (Hero and Grids).
 * Sorts by Score Descending, then Votes Descending to break ties.
 * 
 * @param {Array<Object>} movies - The array of movie summary objects to sort.
 * @returns {Array<Object>} A new sorted array.
 */
function sortMovies(movies) {
    return [...movies].sort((a, b) => {
        const scoreA = parseFloat(a.imdb_score);
        const scoreB = parseFloat(b.imdb_score);
        if (scoreB !== scoreA) return scoreB - scoreA;
        return (b.votes || 0) - (a.votes || 0);
    });
}

/**
 * Updates the Hero section DOM elements with movie data.
 * Sets the background image, title, summary, and 'Détails' button click handler.
 * 
 * @param {Object} movie - Full movie details object from fetchMovieDetails.
 */
function updateHeroDOM(movie) {
    const heroImg = document.getElementById('best-movie-img');
    if (heroImg) {
        heroImg.src = movie.image_url;
        heroImg.onerror = () => { heroImg.src = 'assets/img/placeholder.png'; };
    }
    const titleEl = document.getElementById('best-movie-title');
    const summaryEl = document.getElementById('best-movie-summary');
    const detailsBtn = document.getElementById('best-movie-details');
    
    if (titleEl) titleEl.textContent = movie.title;
    if (summaryEl) summaryEl.textContent = movie.long_description || movie.description;
    if (detailsBtn) detailsBtn.onclick = () => openModal(movie.id);
}

/**
 * Prepares the custom genre grid into a loading state.
 */
function prepareCustomGridForLoading() {
    const grid = document.getElementById('custom-grid');
    const placeholder = document.getElementById('custom-placeholder');
    if (placeholder) placeholder.style.display = 'none';
    if (grid) {
        grid.classList.remove('hidden-element');
        grid.innerHTML = '<p class="loader-text" style="text-align:center; padding:20px; font-family:Oswald; color:var(--brand-dark);">Chargement...</p>';
    }
}
