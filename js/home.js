// Home page navigation
document.addEventListener('DOMContentLoaded', function() {
    const sectorCards = document.querySelectorAll('.sector-card');
    
    sectorCards.forEach(card => {
        card.addEventListener('click', function() {
            const sector = this.dataset.sector;
            
            // Available demos
            if (sector === 'ristorazione' || sector === 'hospitality') {
                window.location.href = `settori/${sector}/index.html`;
            } 
            // Coming soon sectors
            else if (sector === 'altro') {
                Toast.show('Contattaci per soluzioni personalizzate', 'info', 4000);
            }
            else {
                window.location.href = `settori/coming-soon/index.html?sector=${sector}`;
            }
        });
        
        // Add hover effect
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});
