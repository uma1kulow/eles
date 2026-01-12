// ELES - Enhanced Main JavaScript with Full Functionality
let currentMovieId = null;
let currentFilter = 'all';
let currentPage = 1;
const moviesPerPage = 12;
let heroSlideIndex = 0;
let heroSlideInterval;

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    initializeTheme();
    initializeNavigation();
    initializeHeroSlider();
    initializeSearch();
    initializeMovies();
    initializeModals();
    initializeFavorites();
    initializeQuickActions();
    initializeFilters();
    initializeMobileMenu();
    
    // Update favorites count on load
    updateFavoritesCount();
    
    // Load initial movies
    loadMovies();
    
    // Initialize smooth scrolling
    initializeSmoothScrolling();
}

// Theme Management
function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'dark';
    
    document.body.className = currentTheme + '-theme';
    updateThemeIcon(currentTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.body.className = newTheme + '-theme';
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        showNotification(`Switched to ${newTheme} theme`, 'success');
    });
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// Navigation
function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.backdropFilter = 'blur(25px)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.backdropFilter = 'blur(20px)';
        }
    });
    
    // Active nav link management
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const target = this.getAttribute('href');
            if (target.startsWith('#')) {
                const element = document.querySelector(target);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// Hero Slider
function initializeHeroSlider() {
    const featuredMovies = getFeaturedMovies();
    const heroSlider = document.querySelector('.hero-slider');
    const heroPrev = document.getElementById('heroPrev');
    const heroNext = document.getElementById('heroNext');
    
    // Create hero slides
    heroSlider.innerHTML = '';
    featuredMovies.forEach((movie, index) => {
        const slide = createHeroSlide(movie, index === 0);
        heroSlider.appendChild(slide);
    });
    
    // Navigation controls
    heroPrev.addEventListener('click', () => changeHeroSlide(-1));
    heroNext.addEventListener('click', () => changeHeroSlide(1));
    
    // Auto-play
    startHeroSlideshow();
    
    // Pause on hover
    const hero = document.querySelector('.hero');
    hero.addEventListener('mouseenter', stopHeroSlideshow);
    hero.addEventListener('mouseleave', startHeroSlideshow);
}

function createHeroSlide(movie, isActive) {
    const currentLang = languageManager.currentLanguage;
    const slide = document.createElement('div');
    slide.className = `hero-slide ${isActive ? 'active' : ''}`;
    slide.style.backgroundImage = `url(${movie.backdrop})`;
    
    slide.innerHTML = `
        <div class="hero-content">
            <div class="hero-badge">Featured Movie</div>
            <h1 class="hero-title">${movie.title[currentLang]}</h1>
            <p class="hero-description">${movie.description[currentLang]}</p>
            <div class="hero-meta">
                <span class="rating">★ ${movie.rating}</span>
                <span class="year">${movie.year}</span>
                <span class="genre">${movie.genre[currentLang]}</span>
                <span class="duration">${movie.duration}</span>
            </div>
            <div class="hero-buttons">
                <button class="btn btn-primary" onclick="watchMovie(${movie.id})">
                    <i class="fas fa-play"></i>
                    <span data-key="watch-now">Watch Now</span>
                </button>
                <button class="btn btn-secondary" onclick="showTrailer(${movie.id})">
                    <i class="fas fa-film"></i>
                    <span data-key="trailer">Trailer</span>
                </button>
                <button class="btn btn-outline" onclick="addToFavorites(${movie.id})">
                    <i class="fas fa-plus"></i>
                    <span data-key="my-list">My List</span>
                </button>
                <button class="btn btn-info" onclick="openMovieModal(${movie.id})">
                    <i class="fas fa-info-circle"></i>
                    <span data-key="more-info">More Info</span>
                </button>
            </div>
        </div>
        <div class="hero-overlay"></div>
    `;
    
    return slide;
}

function changeHeroSlide(direction) {
    const slides = document.querySelectorAll('.hero-slide');
    slides[heroSlideIndex].classList.remove('active');
    
    heroSlideIndex += direction;
    if (heroSlideIndex >= slides.length) heroSlideIndex = 0;
    if (heroSlideIndex < 0) heroSlideIndex = slides.length - 1;
    
    slides[heroSlideIndex].classList.add('active');
}

function startHeroSlideshow() {
    stopHeroSlideshow();
    heroSlideInterval = setInterval(() => changeHeroSlide(1), 5000);
}

function stopHeroSlideshow() {
    if (heroSlideInterval) {
        clearInterval(heroSlideInterval);
        heroSlideInterval = null;
    }
}

// Search Functionality
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const query = this.value.trim();
            if (query.length > 2) {
                const results = searchMovies(query);
                displayMovies(results);
                showNotification(`Found ${results.length} movies`, 'info');
            } else if (query.length === 0) {
                loadMovies();
            }
        }, 300);
    });
    
    searchBtn.addEventListener('click', function() {
        const query = searchInput.value.trim();
        if (query) {
            const results = searchMovies(query);
            displayMovies(results);
            showNotification(`Found ${results.length} movies`, 'info');
        }
    });
    
    // Enter key support
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
}

// Movies Management
function initializeMovies() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    loadMoreBtn.addEventListener('click', function() {
        currentPage++;
        loadMovies(true);
    });
}

function loadMovies(append = false) {
    const movies = getMoviesByCategory(currentFilter);
    const startIndex = append ? (currentPage - 1) * moviesPerPage : 0;
    const endIndex = currentPage * moviesPerPage;
    const moviesToShow = movies.slice(startIndex, endIndex);
    
    if (append) {
        appendMovies(moviesToShow);
    } else {
        displayMovies(moviesToShow);
    }
    
    // Hide load more button if no more movies
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (endIndex >= movies.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

function displayMovies(movies) {
    const moviesGrid = document.getElementById('moviesGrid');
    const currentLang = languageManager.currentLanguage;
    
    moviesGrid.innerHTML = '';
    
    if (movies.length === 0) {
        moviesGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p data-key="no-results">No movies found</p>
            </div>
        `;
        return;
    }
    
    movies.forEach((movie, index) => {
        const movieCard = createMovieCard(movie, currentLang);
        movieCard.style.animationDelay = `${index * 0.1}s`;
        moviesGrid.appendChild(movieCard);
    });
}

function appendMovies(movies) {
    const moviesGrid = document.getElementById('moviesGrid');
    const currentLang = languageManager.currentLanguage;
    const currentCount = moviesGrid.children.length;
    
    movies.forEach((movie, index) => {
        const movieCard = createMovieCard(movie, currentLang);
        movieCard.style.animationDelay = `${(currentCount + index) * 0.1}s`;
        movieCard.classList.add('fade-in');
        moviesGrid.appendChild(movieCard);
    });
}

function createMovieCard(movie, language) {
    const movieCard = document.createElement('div');
    movieCard.className = 'movie-card hover-3d';
    movieCard.setAttribute('data-movie-id', movie.id);
    
    const isFav = isFavorite(movie.id);
    
    movieCard.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title[language]}" class="movie-poster" loading="lazy">
        <div class="movie-info">
            <h3 class="movie-title">${movie.title[language]}</h3>
            <p class="movie-description">${movie.description[language]}</p>
            <div class="movie-meta">
                <span class="movie-year">${movie.year}</span>
                <span class="movie-genre">${movie.genre[language]}</span>
                <span class="movie-rating">★ ${movie.rating}</span>
            </div>
            <div class="movie-actions">
                <button class="movie-action-btn" onclick="watchMovie(${movie.id})" title="Watch Movie">
                    <i class="fas fa-play"></i>
                </button>
                <button class="movie-action-btn" onclick="openMovieModal(${movie.id})" title="More Info">
                    <i class="fas fa-info-circle"></i>
                </button>
                <button class="movie-action-btn ${isFav ? 'favorite' : ''}" onclick="toggleFavorite(${movie.id})" title="Add to Favorites">
                    <i class="fas fa-heart"></i>
                </button>
                <button class="movie-action-btn" onclick="shareMovie(${movie.id})" title="Share">
                    <i class="fas fa-share"></i>
                </button>
            </div>
        </div>
    `;
    
    return movieCard;
}

// Modal Management
function initializeModals() {
    // Movie modal
    const movieModal = document.getElementById('movieModal');
    const videoModal = document.getElementById('videoModal');
    const favoritesModal = document.getElementById('favoritesModal');
    
    // Close modals when clicking outside
    [movieModal, videoModal, favoritesModal].forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    });
    
    // Close modals with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

function openMovieModal(movieId) {
    const movie = getMovieById(movieId);
    if (!movie) return;
    
    currentMovieId = movieId;
    const modal = document.getElementById('movieModal');
    const currentLang = languageManager.currentLanguage;
    
    // Update modal content
    document.getElementById('modalPoster').src = movie.poster;
    document.getElementById('modalTitle').textContent = movie.title[currentLang];
    document.getElementById('modalDescription').textContent = movie.description[currentLang];
    document.getElementById('modalYear').textContent = movie.year;
    document.getElementById('modalGenre').textContent = movie.genre[currentLang];
    document.getElementById('modalRating').textContent = `★ ${movie.rating}`;
    document.getElementById('modalDuration').textContent = movie.duration;
    
    // Update cast
    const castContainer = document.getElementById('modalCast');
    if (movie.cast && movie.cast.length > 0) {
        castContainer.innerHTML = `
            <h4>Cast</h4>
            <div class="cast-list">
                ${movie.cast.map(actor => `<span class="cast-member">${actor}</span>`).join('')}
            </div>
        `;
    }
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
}

function closeModal() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    });
    
    document.body.style.overflow = 'auto';
    
    // Stop video if playing
    const videoPlayer = document.getElementById('videoPlayer');
    if (videoPlayer) {
        videoPlayer.pause();
        videoPlayer.currentTime = 0;
    }
}
// Video Player Functions
function watchMovie(movieId) {
    const movie = getMovieById(movieId);
    if (!movie || !movie.videoUrl) {
        showNotification('Video not available', 'error');
        return;
    }
    
    currentMovieId = movieId;
    const videoModal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('videoPlayer');
    const videoTitle = document.getElementById('videoTitle');
    const currentLang = languageManager.currentLanguage;
    
    // Set video source and title
    videoPlayer.src = movie.videoUrl;
    videoTitle.textContent = movie.title[currentLang];
    
    // Show video modal
    videoModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Auto-play video
    videoPlayer.play().catch(e => {
        console.log('Auto-play prevented:', e);
    });
    
    showNotification(`Now playing: ${movie.title[currentLang]}`, 'success');
}

function watchMovieFromModal() {
    if (currentMovieId) {
        closeModal();
        setTimeout(() => watchMovie(currentMovieId), 300);
    }
}

function showTrailer(movieId) {
    const movie = getMovieById(movieId);
    if (!movie || !movie.trailerUrl) {
        showNotification('Trailer not available', 'error');
        return;
    }
    
    currentMovieId = movieId;
    const videoModal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('videoPlayer');
    const videoTitle = document.getElementById('videoTitle');
    const currentLang = languageManager.currentLanguage;
    
    // Set trailer source and title
    videoPlayer.src = movie.trailerUrl;
    videoTitle.textContent = `${movie.title[currentLang]} - Trailer`;
    
    // Show video modal
    videoModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Auto-play trailer
    videoPlayer.play().catch(e => {
        console.log('Auto-play prevented:', e);
    });
    
    showNotification(`Playing trailer: ${movie.title[currentLang]}`, 'info');
}

function showTrailerFromModal() {
    if (currentMovieId) {
        closeModal();
        setTimeout(() => showTrailer(currentMovieId), 300);
    }
}

function closeVideoPlayer() {
    const videoModal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('videoPlayer');
    
    videoPlayer.pause();
    videoPlayer.currentTime = 0;
    videoModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function togglePlay() {
    const videoPlayer = document.getElementById('videoPlayer');
    const playPauseIcon = document.getElementById('playPauseIcon');
    
    if (videoPlayer.paused) {
        videoPlayer.play();
        playPauseIcon.className = 'fas fa-pause';
    } else {
        videoPlayer.pause();
        playPauseIcon.className = 'fas fa-play';
    }
}

function toggleFullscreen() {
    const videoPlayer = document.getElementById('videoPlayer');
    
    if (videoPlayer.requestFullscreen) {
        videoPlayer.requestFullscreen();
    } else if (videoPlayer.webkitRequestFullscreen) {
        videoPlayer.webkitRequestFullscreen();
    } else if (videoPlayer.msRequestFullscreen) {
        videoPlayer.msRequestFullscreen();
    }
}

function toggleMute() {
    const videoPlayer = document.getElementById('videoPlayer');
    const muteIcon = document.getElementById('muteIcon');
    
    videoPlayer.muted = !videoPlayer.muted;
    muteIcon.className = videoPlayer.muted ? 'fas fa-volume-mute' : 'fas fa-volume-up';
}

// Favorites Management
function initializeFavorites() {
    const favoritesBtn = document.getElementById('favoritesBtn');
    
    favoritesBtn.addEventListener('click', function() {
        showFavorites();
    });
}

function toggleFavorite(movieId) {
    const movie = getMovieById(movieId);
    if (!movie) return;
    
    const currentLang = languageManager.currentLanguage;
    
    if (isFavorite(movieId)) {
        removeFromFavorites(movieId);
        showNotification(`Removed "${movie.title[currentLang]}" from favorites`, 'info');
    } else {
        addToFavorites(movieId);
        showNotification(`Added "${movie.title[currentLang]}" to favorites`, 'success');
    }
    
    // Update UI
    updateMovieCardFavoriteStatus(movieId);
}

function addToFavoritesFromModal() {
    if (currentMovieId) {
        toggleFavorite(currentMovieId);
    }
}

function updateMovieCardFavoriteStatus(movieId) {
    const movieCard = document.querySelector(`[data-movie-id="${movieId}"]`);
    if (movieCard) {
        const favoriteBtn = movieCard.querySelector('.movie-action-btn:nth-child(3)');
        if (favoriteBtn) {
            if (isFavorite(movieId)) {
                favoriteBtn.classList.add('favorite');
            } else {
                favoriteBtn.classList.remove('favorite');
            }
        }
    }
}

function showFavorites() {
    const favoriteMovies = getFavoriteMovies();
    const favoritesModal = document.getElementById('favoritesModal');
    const favoritesGrid = document.getElementById('favoritesGrid');
    const currentLang = languageManager.currentLanguage;
    
    favoritesGrid.innerHTML = '';
    
    if (favoriteMovies.length === 0) {
        favoritesGrid.innerHTML = `
            <div class="no-favorites">
                <i class="fas fa-heart"></i>
                <p>No favorite movies yet</p>
                <p>Add movies to your favorites to see them here</p>
            </div>
        `;
    } else {
        favoriteMovies.forEach(movie => {
            const favoriteCard = document.createElement('div');
            favoriteCard.className = 'favorite-card';
            favoriteCard.innerHTML = `
                <img src="${movie.poster}" alt="${movie.title[currentLang]}">
                <div class="favorite-info">
                    <h4>${movie.title[currentLang]}</h4>
                    <p>★ ${movie.rating}</p>
                    <div class="favorite-actions">
                        <button onclick="watchMovie(${movie.id})" class="btn btn-primary btn-sm">
                            <i class="fas fa-play"></i>
                        </button>
                        <button onclick="removeFromFavorites(${movie.id}); showFavorites();" class="btn btn-outline btn-sm">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            favoritesGrid.appendChild(favoriteCard);
        });
    }
    
    favoritesModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeFavoritesModal() {
    const favoritesModal = document.getElementById('favoritesModal');
    favoritesModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function clearAllFavorites() {
    if (confirm('Are you sure you want to clear all favorites?')) {
        userFavorites = [];
        localStorage.setItem('userFavorites', JSON.stringify(userFavorites));
        updateFavoritesCount();
        showFavorites();
        showNotification('All favorites cleared', 'info');
    }
}
// Quick Actions and Utility Functions
function initializeQuickActions() {
    // Quick action buttons are handled by onclick attributes in HTML
}

function showSection(section) {
    let movies = [];
    
    switch(section) {
        case 'trending':
            movies = getTrendingMovies();
            break;
        case 'new-releases':
            movies = getNewReleases();
            break;
        case 'top-rated':
            movies = getTopRatedMovies();
            break;
        default:
            movies = moviesData;
    }
    
    displayMovies(movies);
    showNotification(`Showing ${section.replace('-', ' ')}`, 'info');
    
    // Scroll to movies section
    document.getElementById('movies').scrollIntoView({ behavior: 'smooth' });
}

function showRandomMovie() {
    const randomMovie = getRandomMovie();
    openMovieModal(randomMovie.id);
}

// Filter Management
function initializeFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active filter
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Apply filter
            currentFilter = filter;
            currentPage = 1;
            loadMovies();
            
            showNotification(`Filtered by: ${filter === 'all' ? 'All movies' : filter}`, 'info');
        });
    });
}

function filterByCategory(category) {
    currentFilter = category;
    currentPage = 1;
    
    // Update filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-filter') === category) {
            btn.classList.add('active');
        }
    });
    
    loadMovies();
    
    // Scroll to movies section
    document.getElementById('movies').scrollIntoView({ behavior: 'smooth' });
    
    showNotification(`Showing ${category} movies`, 'info');
}

// Mobile Menu
function initializeMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
}

// Utility Functions
function shareMovie(movieId) {
    const movie = getMovieById(movieId);
    if (!movie) return;
    
    const currentLang = languageManager.currentLanguage;
    const shareData = {
        title: `ELES - ${movie.title[currentLang]}`,
        text: movie.description[currentLang],
        url: window.location.href
    };
    
    if (navigator.share) {
        navigator.share(shareData);
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(`${shareData.title} - ${shareData.url}`).then(() => {
            showNotification('Movie link copied to clipboard', 'success');
        });
    }
}

function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Footer Functions
function openSocialLink(platform) {
    const urls = {
        facebook: 'https://facebook.com',
        twitter: 'https://twitter.com',
        instagram: 'https://instagram.com',
        youtube: 'https://youtube.com'
    };
    
    if (urls[platform]) {
        window.open(urls[platform], '_blank');
    }
}

function showHelp() {
    showNotification('Help center would open here', 'info');
}

function showContact() {
    showNotification('Contact form would open here', 'info');
}

function showPrivacy() {
    showNotification('Privacy policy would open here', 'info');
}

function showTerms() {
    showNotification('Terms of service would open here', 'info');
}

function showProfile() {
    showNotification('User profile would open here', 'info');
}

function showWatchlist() {
    showNotification('Watchlist would open here', 'info');
}

function showSettings() {
    showNotification('Settings would open here', 'info');
}

function showCookies() {
    showNotification('Cookie policy would open here', 'info');
}

// Notification System
function showNotification(message, type = 'info') {
    const container = document.getElementById('notificationContainer');
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="notification-icon ${getNotificationIcon(type)}"></i>
            <span class="notification-text">${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    container.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        removeNotification(notification);
    }, 4000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        removeNotification(notification);
    });
}

function removeNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'fas fa-check-circle';
        case 'error': return 'fas fa-exclamation-circle';
        case 'warning': return 'fas fa-exclamation-triangle';
        default: return 'fas fa-info-circle';
    }
}

// Add additional CSS for new features
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .fade-in {
        opacity: 0;
        transform: translateY(30px);
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .no-results {
        text-align: center;
        padding: 4rem 2rem;
        color: var(--text-muted);
        grid-column: 1 / -1;
    }
    
    .no-results i {
        font-size: 4rem;
        margin-bottom: 1rem;
        opacity: 0.5;
    }
    
    .no-favorites {
        text-align: center;
        padding: 4rem 2rem;
        color: var(--text-muted);
        grid-column: 1 / -1;
    }
    
    .no-favorites i {
        font-size: 4rem;
        margin-bottom: 1rem;
        color: var(--primary-color);
        opacity: 0.5;
    }
    
    .favorite-card {
        background: var(--bg-card);
        border-radius: 12px;
        overflow: hidden;
        transition: all 0.3s ease;
        border: 1px solid var(--border-color);
    }
    
    .favorite-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 30px var(--shadow-medium);
    }
    
    .favorite-card img {
        width: 100%;
        height: 200px;
        object-fit: cover;
    }
    
    .favorite-info {
        padding: 1rem;
    }
    
    .favorite-info h4 {
        margin: 0 0 0.5rem 0;
        font-size: 1rem;
        color: var(--text-primary);
    }
    
    .favorite-actions {
        display: flex;
        gap: 0.5rem;
        margin-top: 1rem;
    }
    
    .btn-sm {
        padding: 0.5rem 1rem;
        font-size: 0.8rem;
    }
    
    .movie-action-btn.favorite {
        background: var(--primary-color);
        color: white;
    }
    
    .cast-list {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-top: 1rem;
    }
    
    .cast-member {
        background: var(--bg-secondary);
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-size: 0.9rem;
        color: var(--text-secondary);
    }
    
    .mobile-menu-toggle.active span:nth-child(1) {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .mobile-menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-toggle.active span:nth-child(3) {
        transform: rotate(45deg) translate(-5px, -6px);
    }
    
    @media (max-width: 768px) {
        .nav-menu.active {
            display: flex;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--bg-card);
            flex-direction: column;
            padding: 2rem;
            border-top: 1px solid var(--border-color);
            box-shadow: 0 10px 30px var(--shadow-medium);
        }
        
        .search-container {
            width: 100%;
            margin: 1rem 0;
        }
        
        .search-container input {
            width: 100%;
        }
    }
`;
document.head.appendChild(additionalStyles);