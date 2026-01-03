// Open Contact Modal
function openContactModal() {
    const modal = document.getElementById('contactModal');
    const contactForm = document.getElementById('contactForm');
    const thankYouMessage = document.getElementById('thankYouMessage');
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset to show form and hide thank you message
    contactForm.classList.remove('hidden');
    thankYouMessage.classList.remove('active');
}

// Close Contact Modal
function closeContactModal() {
    const modal = document.getElementById('contactModal');
    const contactForm = document.getElementById('contactForm');
    const thankYouMessage = document.getElementById('thankYouMessage');
    
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Reset form and messages after modal closes
    setTimeout(() => {
        contactForm.classList.remove('hidden');
        thankYouMessage.classList.remove('active');
        
        // Clear form fields
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('phone').value = '';
        document.getElementById('message').value = '';
    }, 300);
}

// Submit Form
function submitForm() {
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validation
    if (!name || !email || !message) {
        alert('Please fill in all required fields (Name, Email, and Project Requirements)');
        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Create email content
    const subject = encodeURIComponent('New Project Inquiry from ' + name);
    const body = encodeURIComponent(
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Phone: ' + (phone || 'Not provided') + '\n\n' +
        'Project Requirements:\n' + message
    );

    // IMPORTANT: Replace with your actual email address
    const yourEmail = 'gayatrihc@example.com';
    
    // Open email client with pre-filled data
    window.location.href = `mailto:${yourEmail}?subject=${subject}&body=${body}`;

    // Hide form and show thank you message
    const contactForm = document.getElementById('contactForm');
    const thankYouMessage = document.getElementById('thankYouMessage');
    
    contactForm.classList.add('hidden');
    thankYouMessage.classList.add('active');
    
    // Auto close modal after 5 seconds
    setTimeout(() => {
        closeContactModal();
    }, 5000);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('contactModal');
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeContactModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeContactModal();
        }
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
