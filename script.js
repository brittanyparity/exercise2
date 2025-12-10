const image = document.getElementById('hoverImage');
const originalSrc = image.src;
const hoverSrc = 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=600&fit=crop';

// Alternative hover image source
// You can also use a filter effect instead by uncommenting the filter code below

image.addEventListener('mouseenter', function() {
    // Option 1: Switch image source
    this.src = hoverSrc;
    
    // Option 2: Apply filter (uncomment to use filter instead of image switch)
    // this.style.filter = 'sepia(100%) brightness(1.2) contrast(1.1)';
});

image.addEventListener('mouseleave', function() {
    // Option 1: Return to original image
    this.src = originalSrc;
    
    // Option 2: Remove filter (uncomment if using filter)
    // this.style.filter = 'none';
});

