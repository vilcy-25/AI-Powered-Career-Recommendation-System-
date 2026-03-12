// Form submission handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('recommendation-form');
    const loading = document.getElementById('loading');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            // Show loading indicator
            loading.style.display = 'block';
            
            // Disable submit button to prevent double submission
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.textContent = 'Processing...';
        });
    }
    
    // Skill selection helper
    const skillCheckboxes = document.querySelectorAll('input[name="skills[]"]');
    const maxSkills = 15; // Maximum skills a user can select
    
    skillCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const selectedCount = document.querySelectorAll('input[name="skills[]"]:checked').length;
            
            if (selectedCount > maxSkills) {
                this.checked = false;
                alert(`You can select a maximum of ${maxSkills} skills. Please uncheck some skills first.`);
            }
        });
    });
    
    // Category selection
    const categoryHeaders = document.querySelectorAll('.skill-category h3');
    categoryHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const category = this.parentElement;
            const checkboxes = category.querySelectorAll('input[type="checkbox"]');
            const allChecked = Array.from(checkboxes).every(cb => cb.checked);
            
            checkboxes.forEach(cb => {
                cb.checked = !allChecked;
            });
        });
    });
});

// Results page interactions
function filterRecommendations() {
    const minScore = document.getElementById('min-score').value;
    const cards = document.querySelectorAll('.career-card');
    
    cards.forEach(card => {
        const score = parseFloat(card.dataset.score);
        if (score >= minScore) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function sortRecommendations() {
    const sortBy = document.getElementById('sort-by').value;
    const container = document.querySelector('.recommendations-section');
    const cards = Array.from(document.querySelectorAll('.career-card'));
    
    cards.sort((a, b) => {
        if (sortBy === 'score') {
            return parseFloat(b.dataset.score) - parseFloat(a.dataset.score);
        } else if (sortBy === 'salary') {
            const salaryA = parseFloat(a.querySelector('.detail-item:contains("Salary")').textContent.replace(/[^0-9]/g, ''));
            const salaryB = parseFloat(b.querySelector('.detail-item:contains("Salary")').textContent.replace(/[^0-9]/g, ''));
            return salaryB - salaryA;
        }
    });
    
    cards.forEach(card => container.appendChild(card));
}

// Export recommendations
function exportToPDF() {
    // This would integrate with a PDF generation library
    alert('PDF export feature coming soon!');
}

function shareRecommendations() {
    if (navigator.share) {
        navigator.share({
            title: 'My Career Recommendations',
            text: 'Check out my career recommendations from the AI Career System!',
            url: window.location.href
        });
    } else {
        alert('Share feature not supported on this browser');
    }
}

// Analytics tracking (optional)
function trackUserInteraction(event, data) {
    // Send analytics data to server
    fetch('/api/track', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            event: event,
            data: data,
            timestamp: new Date().toISOString()
        })
    });
}
// ========================================
// ANIMATION CONTROLS
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Create particle background
    createParticleBackground();
    
    // 2. Add scroll animations
    addScrollAnimations();
    
    // 3. Add hover effects to cards
    addHoverEffects();
    
    // 4. Animate skill tags on click
    animateSkillTags();
    
    // 5. Add typing effect to headers
    addTypingEffect();
});

// Create floating particles in background
function createParticleBackground() {
    const container = document.querySelector('body');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random size
        const size = Math.random() * 100 + 20;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random animation delay
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        container.appendChild(particle);
    }
}

// Add animations when scrolling
function addScrollAnimations() {
    const elements = document.querySelectorAll('.career-card, .skill-category, .form-section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(el => observer.observe(el));
}

// Add hover effects
function addHoverEffects() {
    const cards = document.querySelectorAll('.career-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}

// Animate skill tags when selected
function animateSkillTags() {
    const checkboxes = document.querySelectorAll('input[name="skills[]"]');
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const label = this.parentElement;
            
            if (this.checked) {
                label.style.animation = 'bounce 0.5s ease';
                setTimeout(() => {
                    label.style.animation = '';
                }, 500);
            }
        });
    });
}

// Add typing effect to headers
function addTypingEffect() {
    const headers = document.querySelectorAll('h1, h2');
    
    headers.forEach(header => {
        const text = header.textContent;
        if (text.length < 30) { // Only for short headers
            header.classList.add('typewriter');
        }
    });
}

// Show confetti on results page
function showConfetti() {
    if (!window.location.href.includes('results')) return;
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            
            // Random colors
            const colors = ['#667eea', '#764ba2', '#ff6b6b', '#4ecdc4', '#45b7d1'];
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            // Random position
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animationDelay = Math.random() * 2 + 's';
            
            document.body.appendChild(confetti);
            
            // Remove after animation
            setTimeout(() => confetti.remove(), 5000);
        }, i * 100);
    }
}

// Call confetti on results page
if (window.location.href.includes('results')) {
    showConfetti();
}