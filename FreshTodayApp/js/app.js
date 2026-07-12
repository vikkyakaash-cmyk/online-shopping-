document.addEventListener('DOMContentLoaded', () => {
    // Add to cart interaction
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default if inside a link
            
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-check')) return; // Already added
            
            // Animate button
            icon.className = 'fas fa-check';
            this.style.background = 'var(--text-main)';
            
            // Update all cart badges
            const badges = document.querySelectorAll('.cart-badge');
            badges.forEach(badge => {
                let count = parseInt(badge.innerText) || 0;
                badge.innerText = count + 1;
                
                // Pulse animation for badge
                badge.style.transform = 'scale(1.4)';
                setTimeout(() => {
                    badge.style.transform = 'scale(1)';
                }, 300);
            });
            
            // Reset button after 2 seconds
            setTimeout(() => {
                icon.className = 'fas fa-plus';
                this.style.background = 'var(--primary)';
            }, 2000);
        });
    });

    // Favorite button interaction
    const favBtns = document.querySelectorAll('.fav-btn');
    favBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const icon = this.querySelector('i');
            if (icon.classList.contains('far')) {
                icon.className = 'fas fa-heart';
                icon.style.color = 'var(--danger)';
            } else {
                icon.className = 'far fa-heart';
                icon.style.color = 'inherit';
            }
            
            // Add a little pop animation
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });

    // Simple smooth scrolling for horizontal scroll areas using wheel
    const horizontalScrolls = document.querySelectorAll('.horizontal-scroll');
    horizontalScrolls.forEach(scroll => {
        scroll.addEventListener('wheel', (evt) => {
            evt.preventDefault();
            scroll.scrollLeft += evt.deltaY;
        });
    });
});
