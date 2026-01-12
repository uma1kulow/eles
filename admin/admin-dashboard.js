// Admin Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    checkAuthentication();
    initializeDashboard();
});

function checkAuthentication() {
    const sessionData = localStorage.getItem('adminSession') || sessionStorage.getItem('adminSession');
    
    if (!sessionData) {
        window.location.href = 'login.html';
        return;
    }
    
    try {
        const session = JSON.parse(sessionData);
        const loginTime = new Date(session.loginTime);
        const now = new Date();
        const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
        
        // Session valid for 24 hours
        if (hoursDiff >= 24) {
            localStorage.removeItem('adminSession');
            sessionStorage.removeItem('adminSession');
            window.location.href = 'login.html';
            return;
        }
        
        // Update username display
        document.getElementById('adminUsername').textContent = session.username;
        
    } catch (e) {
        console.error('Invalid session data');
        window.location.href = 'login.html';
    }
}

function initializeDashboard() {
    initializeNavigation();
    initializeTheme();
    initializeModals();
    loadMoviesTable();
    initializeLogout();
    
    // Load dashboard by default
    showSection('dashboard');
}

function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item[data-section]');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const section = this.getAttribute('data-section');
            showSection(section);
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Update page title
            const title = this.querySelector('span').textContent;
            document.getElementById('pageTitle').textContent = title;
        });
    });
}

function showSection(sectionName) {
    // Hide all content sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show selected section
    const targetSection = document.getElementById(sectionName + '-content');
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Load section-specific data
    switch(sectionName) {
        case 'movies':
            loadMoviesTable();
            break;
        case 'analytics':
            loadAnalytics();
            break;
        case 'users':
            loadUsersTable();
            break;
    }
}

function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Set initial theme
    document.body.className = currentTheme + '-theme';
    updateThemeIcon(currentTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.body.className = newTheme + '-theme';
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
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

function initializeModals() {
    const addMovieBtn = document.getElementById('addMovieBtn');
    const addMovieModal = document.getElementById('addMovieModal');
    const closeBtn = addMovieModal.querySelector('.close');
    const addMovieForm = document.getElementById('addMovieForm');
    
    // Open modal
    addMovieBtn.addEventListener('click', function() {
        addMovieModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
    
    // Close modal
    closeBtn.addEventListener('click', closeAddMovieModal);
    
    // Close modal when clicking outside
    addMovieModal.addEventListener('click', function(e) {
        if (e.target === addMovieModal) {
            closeAddMovieModal();
        }
    });
    
    // Handle form submission
    addMovieForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleAddMovie();
    });
    
    // File upload handling
    const fileInput = addMovieModal.querySelector('input[type="file"]');
    const fileUpload = addMovieModal.querySelector('.file-upload');
    
    fileUpload.addEventListener('click', function() {
        fileInput.click();
    });
    
    fileInput.addEventListener('change', function() {
        if (this.files.length > 0) {
            const fileName = this.files[0].name;
            fileUpload.querySelector('p').textContent = `Selected: ${fileName}`;
            fileUpload.style.borderColor = 'var(--primary-color)';
        }
    });
}

function closeAddMovieModal() {
    const addMovieModal = document.getElementById('addMovieModal');
    addMovieModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Reset form
    document.getElementById('addMovieForm').reset();
    const fileUpload = addMovieModal.querySelector('.file-upload');
    fileUpload.querySelector('p').textContent = 'Click to upload poster image';
    fileUpload.style.borderColor = 'var(--border-color)';
}

function handleAddMovie() {
    const formData = new FormData(document.getElementById('addMovieForm'));
    const movieData = {};
    
    // Extract form data
    for (let [key, value] of formData.entries()) {
        if (key !== 'poster') {
            movieData[key] = value;
        }
    }
    
    // Show loading state
    const submitBtn = document.querySelector('#addMovieForm button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Adding Movie...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Add movie to data (in real app, this would be an API call)
        const newMovie = {
            id: moviesData.length + 1,
            title: {
                en: movieData.title_en,
                ru: movieData.title_ru || movieData.title_en,
                ky: movieData.title_ky || movieData.title_en
            },
            description: {
                en: movieData.description_en,
                ru: movieData.description_en, // In real app, you'd have separate fields
                ky: movieData.description_en
            },
            year: parseInt(movieData.year),
            genre: {
                en: movieData.genre,
                ru: movieData.genre,
                ky: movieData.genre
            },
            rating: parseFloat(movieData.rating) || 0,
            category: movieData.genre,
            poster: 'https://images.unsplash.com/photo-1489599735734-79b4f9ab7b34?w=400&h=600&fit=crop' // Default poster
        };
        
        moviesData.push(newMovie);
        
        // Success feedback
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Movie Added!';
        submitBtn.style.background = '#10b981';
        
        // Reload movies table
        loadMoviesTable();
        
        // Close modal after delay
        setTimeout(() => {
            closeAddMovieModal();
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
            
            // Show success notification
            showNotification('Movie added successfully!', 'success');
        }, 1500);
        
    }, 2000);
}

function loadMoviesTable() {
    const tableBody = document.getElementById('moviesTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    moviesData.forEach(movie => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <img src="${movie.poster}" alt="${movie.title.en}" style="width: 50px; height: 75px; object-fit: cover; border-radius: 5px;">
            </td>
            <td>${movie.title.en}</td>
            <td>${movie.year}</td>
            <td>${movie.genre.en}</td>
            <td>★ ${movie.rating}</td>
            <td>${Math.floor(Math.random() * 10000)}</td>
            <td>
                <div class="table-actions">
                    <button class="action-btn edit" onclick="editMovie(${movie.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteMovie(${movie.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function editMovie(movieId) {
    const movie = moviesData.find(m => m.id === movieId);
    if (movie) {
        // In a real app, you'd open an edit modal with the movie data
        showNotification(`Edit functionality for "${movie.title.en}" would be implemented here`, 'info');
    }
}

function deleteMovie(movieId) {
    if (confirm('Are you sure you want to delete this movie?')) {
        const index = moviesData.findIndex(m => m.id === movieId);
        if (index > -1) {
            moviesData.splice(index, 1);
            loadMoviesTable();
            showNotification('Movie deleted successfully!', 'success');
        }
    }
}

function loadAnalytics() {
    // In a real app, you'd load analytics data from an API
    console.log('Loading analytics data...');
}

function loadUsersTable() {
    // In a real app, you'd load users data from an API
    console.log('Loading users data...');
}

function initializeLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    
    logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        if (confirm('Are you sure you want to logout?')) {
            // Clear session data
            localStorage.removeItem('adminSession');
            sessionStorage.removeItem('adminSession');
            
            // Redirect to login
            window.location.href = 'login.html';
        }
    });
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', function() {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    });
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

// Add notification styles
const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--bg-card);
        border-radius: 10px;
        box-shadow: 0 10px 30px var(--shadow-medium);
        border-left: 4px solid var(--primary-color);
        z-index: 10000;
        transform: translateX(400px);
        opacity: 0;
        transition: all 0.3s ease;
        min-width: 300px;
        max-width: 500px;
    }
    
    .notification.show {
        transform: translateX(0);
        opacity: 1;
    }
    
    .notification.success {
        border-left-color: #10b981;
    }
    
    .notification.error {
        border-left-color: #ef4444;
    }
    
    .notification.warning {
        border-left-color: #f59e0b;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
    }
    
    .notification-content i:first-child {
        color: var(--primary-color);
        font-size: 1.2rem;
    }
    
    .notification.success .notification-content i:first-child {
        color: #10b981;
    }
    
    .notification.error .notification-content i:first-child {
        color: #ef4444;
    }
    
    .notification.warning .notification-content i:first-child {
        color: #f59e0b;
    }
    
    .notification-content span {
        flex: 1;
        color: var(--text-primary);
    }
    
    .notification-close {
        background: none;
        border: none;
        color: var(--text-muted);
        cursor: pointer;
        padding: 0.25rem;
        border-radius: 50%;
        transition: all 0.3s ease;
    }
    
    .notification-close:hover {
        background: var(--bg-secondary);
        color: var(--text-primary);
    }
    
    .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
    }
    
    .section-header h3 {
        margin: 0;
        color: var(--text-primary);
        font-size: 1.5rem;
    }
    
    .content-section {
        display: none;
    }
    
    .content-section.active {
        display: block;
    }
    
    .user-avatar {
        width: 40px;
        height: 40px;
        background: var(--gradient-primary);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
        font-size: 0.9rem;
    }
    
    .status {
        padding: 0.25rem 0.75rem;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: 500;
    }
    
    .status.active {
        background: #dcfce7;
        color: #166534;
    }
    
    .dark-theme .status.active {
        background: rgba(22, 101, 52, 0.2);
        color: #4ade80;
    }
    
    .text-green { color: #10b981; }
    .text-blue { color: #3b82f6; }
    .text-yellow { color: #f59e0b; }
    
    .analytics-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
        gap: 2rem;
        margin-top: 2rem;
    }
    
    .chart-container {
        background: var(--bg-card);
        padding: 2rem;
        border-radius: 15px;
        box-shadow: 0 5px 20px var(--shadow-light);
    }
    
    .chart-container h4 {
        margin: 0 0 2rem 0;
        color: var(--text-primary);
    }
    
    .chart-placeholder {
        height: 300px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: var(--text-muted);
        border: 2px dashed var(--border-color);
        border-radius: 10px;
    }
    
    .chart-placeholder i {
        font-size: 3rem;
        margin-bottom: 1rem;
    }
    
    .form-actions {
        display: flex;
        gap: 1rem;
        justify-content: flex-end;
        margin-top: 2rem;
        padding-top: 2rem;
        border-top: 1px solid var(--border-color);
    }
    
    @media (max-width: 768px) {
        .notification {
            right: 10px;
            left: 10px;
            min-width: auto;
            max-width: none;
        }
        
        .analytics-grid {
            grid-template-columns: 1fr;
        }
        
        .form-actions {
            flex-direction: column;
        }
    }
`;
document.head.appendChild(style);