// CS Projects Hub - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileMenu();
    initSearchFunctionality();
    initProjectInteractions();
    initSmoothScrolling();
    initAnimations();
    initWishlistCart();
    initQuickView();
    initCategoryFilters();
});

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
    }
}

// Search Functionality
function initSearchFunctionality() {
    const searchInput = document.querySelector('.search-bar input');
    const searchButton = document.querySelector('.search-bar button');
    
    if (searchInput && searchButton) {
        // Search on button click
        searchButton.addEventListener('click', performSearch);
        
        // Search on Enter key
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Live search (optional - can be implemented with debouncing)
        searchInput.addEventListener('input', function() {
            // Implement live search if needed
            // debounce(performLiveSearch, 300);
        });
    }
}

function performSearch() {
    const searchInput = document.querySelector('.search-bar input');
    const query = searchInput.value.trim();
    
    if (query) {
        // Show loading state
        showNotification(`Searching for: ${query}`, 'info');
        
        // Simulate search (replace with actual search logic)
        setTimeout(() => {
            showNotification(`Found 15 projects related to "${query}"`, 'success');
            // Redirect to search results page or filter current projects
            // window.location.href = `/search?q=${encodeURIComponent(query)}`;
        }, 1000);
    } else {
        showNotification('Please enter a search term', 'warning');
    }
}

// Project Interactions
function initProjectInteractions() {
    // Wishlist functionality
    const wishlistButtons = document.querySelectorAll('.wishlist-btn');
    wishlistButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            toggleWishlist(this);
        });
    });
    
    // Add to cart functionality
    const cartButtons = document.querySelectorAll('.cart-btn');
    cartButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            addToCart(this);
        });
    });
    
    // Quick view functionality
    const quickViewButtons = document.querySelectorAll('.quick-view-btn');
    quickViewButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            showQuickView(this);
        });
    });
}

function toggleWishlist(button) {
    const projectCard = button.closest('.project-card');
    const projectTitle = projectCard.querySelector('h3').textContent;
    
    if (button.classList.contains('active')) {
        button.classList.remove('active');
        button.innerHTML = '<i class="fas fa-heart"></i> Wishlist';
        showNotification(`Removed "${projectTitle}" from wishlist`, 'info');
        updateWishlistCount(-1);
    } else {
        button.classList.add('active');
        button.innerHTML = '<i class="fas fa-heart"></i> Wishlisted';
        button.style.background = '#ef4444';
        button.style.color = 'white';
        showNotification(`Added "${projectTitle}" to wishlist`, 'success');
        updateWishlistCount(1);
    }
}

function addToCart(button) {
    const projectCard = button.closest('.project-card');
    const projectTitle = projectCard.querySelector('h3').textContent;
    const projectPrice = projectCard.querySelector('.price').textContent;
    
    // Show loading state
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Adding...';
    button.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        button.innerHTML = '<i class="fas fa-check"></i> Added to Cart';
        button.style.background = '#059669';
        button.disabled = false;
        
        showNotification(`Added "${projectTitle}" to cart`, 'success');
        updateCartCount(1);
        
        // Reset button after delay
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
            button.style.background = '';
        }, 2000);
    }, 1000);
}

// Quick View Modal
function initQuickView() {
    // Create modal HTML
    const modalHTML = `
        <div id="quickViewModal" class="modal">
            <div class="modal-content">
                <span class="close">&times;</span>
                <div class="modal-body">
                    <div class="project-preview">
                        <img src="" alt="Project Preview" id="modalImage">
                        <div class="project-info">
                            <h2 id="modalTitle"></h2>
                            <div class="project-tags" id="modalTags"></div>
                            <p id="modalDescription"></p>
                            <div class="project-meta">
                                <div class="price" id="modalPrice"></div>
                                <div class="rating" id="modalRating"></div>
                            </div>
                            <div class="tech-stack">
                                <h4>Technology Stack:</h4>
                                <div id="modalTechStack"></div>
                            </div>
                            <div class="project-actions">
                                <button class="btn btn-outline wishlist-btn">
                                    <i class="fas fa-heart"></i> Add to Wishlist
                                </button>
                                <button class="btn btn-primary cart-btn">
                                    <i class="fas fa-shopping-cart"></i> Add to Cart
                                </button>
                                <button class="btn btn-secondary">
                                    <i class="fas fa-eye"></i> View Full Details
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Initialize modal functionality
    const modal = document.getElementById('quickViewModal');
    const closeBtn = modal.querySelector('.close');
    
    closeBtn.addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
}

function showQuickView(button) {
    const projectCard = button.closest('.project-card');
    const modal = document.getElementById('quickViewModal');
    
    // Populate modal with project data
    const title = projectCard.querySelector('h3').textContent;
    const description = projectCard.querySelector('p').textContent;
    const price = projectCard.querySelector('.price').textContent;
    const rating = projectCard.querySelector('.rating').innerHTML;
    const tags = projectCard.querySelector('.project-tags').innerHTML;
    const image = projectCard.querySelector('img').src;
    
    // Set modal content
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalDescription').textContent = description;
    document.getElementById('modalPrice').textContent = price;
    document.getElementById('modalRating').innerHTML = rating;
    document.getElementById('modalTags').innerHTML = tags;
    document.getElementById('modalImage').src = image;
    
    // Generate tech stack (this would come from actual project data)
    const techStack = generateTechStack(title);
    document.getElementById('modalTechStack').innerHTML = techStack;
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('quickViewModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function generateTechStack(projectTitle) {
    // This would typically come from the actual project data
    const techStacks = {
        'AI-Powered Customer Support Chatbot': 'Python, TensorFlow, NLTK, Flask, React',
        'Predictive Analytics Dashboard': 'Python, Scikit-learn, Pandas, Plotly, Django',
        'Network Intrusion Detection System': 'Python, Scapy, Scikit-learn, SQLite, Tkinter',
        'E-Learning Platform': 'React, Node.js, MongoDB, Express, Socket.io'
    };
    
    const tech = techStacks[projectTitle] || 'Python, JavaScript, HTML, CSS';
    return tech.split(', ').map(tech => `<span class="tag">${tech}</span>`).join('');
}

// Category Filters
function initCategoryFilters() {
    const categoryItems = document.querySelectorAll('.category-item');
    
    categoryItems.forEach(item => {
        item.addEventListener('click', function() {
            const categoryName = this.querySelector('h3').textContent;
            filterProjectsByCategory(categoryName);
        });
    });
}

function filterProjectsByCategory(category) {
    showNotification(`Filtering projects by: ${category}`, 'info');
    
    // This would typically filter the actual project data
    // For now, we'll just show a notification
    setTimeout(() => {
        showNotification(`Showing ${Math.floor(Math.random() * 50) + 20} projects in ${category}`, 'success');
    }, 1000);
}

// Wishlist and Cart Management
function initWishlistCart() {
    // Initialize counts from localStorage or default to 0
    const wishlistCount = localStorage.getItem('wishlistCount') || 3;
    const cartCount = localStorage.getItem('cartCount') || 2;
    
    updateWishlistCount(0, wishlistCount);
    updateCartCount(0, cartCount);
}

function updateWishlistCount(change, absoluteValue = null) {
    const badge = document.querySelector('.wishlist-icon .badge');
    if (badge) {
        let currentCount = parseInt(badge.textContent);
        if (absoluteValue !== null) {
            currentCount = absoluteValue;
        } else {
            currentCount += change;
        }
        badge.textContent = Math.max(0, currentCount);
        localStorage.setItem('wishlistCount', currentCount);
    }
}

function updateCartCount(change, absoluteValue = null) {
    const badge = document.querySelector('.cart-icon .badge');
    if (badge) {
        let currentCount = parseInt(badge.textContent);
        if (absoluteValue !== null) {
            currentCount = absoluteValue;
        } else {
            currentCount += change;
        }
        badge.textContent = Math.max(0, currentCount);
        localStorage.setItem('cartCount', currentCount);
    }
}

// Smooth Scrolling
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Animations
function initAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.project-card, .category-item, .blog-card');
    animateElements.forEach(el => observer.observe(el));
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    });
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'check-circle',
        'error': 'exclamation-circle',
        'warning': 'exclamation-triangle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        'success': '#059669',
        'error': '#dc2626',
        'warning': '#d97706',
        'info': '#2563eb'
    };
    return colors[type] || '#2563eb';
}

// Add CSS animations for notifications
const notificationStyles = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: auto;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
`;

// Inject notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimization: Lazy loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading if there are lazy images
if (document.querySelectorAll('img[data-src]').length > 0) {
    initLazyLoading();
}

// Add loading states for better UX
function showLoading(element) {
    element.classList.add('loading');
    element.disabled = true;
}

function hideLoading(element) {
    element.classList.remove('loading');
    element.disabled = false;
}

// Export functions for potential external use
window.CSProjectsHub = {
    showNotification,
    toggleWishlist,
    addToCart,
    showQuickView,
    filterProjectsByCategory
};
