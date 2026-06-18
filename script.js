// TBAISA Import Export - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            const spans = hamburger.querySelectorAll('span');
            if (mobileMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = '';
                spans[1].style.opacity = '1';
                spans[2].style.transform = '';
            }
        });
        
        // Close mobile menu when clicking a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = '';
                spans[1].style.opacity = '1';
                spans[2].style.transform = '';
            });
        });
    }
    
    // Active Nav Link Highlighting
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
    
    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Product Inquiry Modal
    const modal = document.getElementById('inquiryModal');
    const modalProductName = document.getElementById('modalProductName');
    const closeModalBtn = document.querySelector('.modal-close');
    const inquiryForm = document.getElementById('inquiryForm');
    
    // Open modal when any "Send Inquiry" button is clicked
    document.querySelectorAll('.send-inquiry-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.getAttribute('data-product');
            if (modalProductName && modal) {
                modalProductName.textContent = productName;
                // Pre-fill the hidden field or select option
                const productSelect = document.getElementById('productInterested');
                if (productSelect) {
                    productSelect.value = productName;
                }
                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Close modal
    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'visible';
        });
        
        // Close when clicking outside modal
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'visible';
            }
        });
    }
    
    // Handle Contact Form Submission (simulated)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = 'Sending...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(function() {
                // Show success message
                const successMessage = document.createElement('div');
                successMessage.style.cssText = 'background:#d4edda;color:#155724;padding:16px;border-radius:8px;margin-top:20px;text-align:center;';
                successMessage.innerHTML = `
                    <strong>Thank you!</strong> Your inquiry has been received. 
                    Our team will contact you within 24 hours.
                `;
                
                contactForm.style.display = 'none';
                contactForm.parentNode.appendChild(successMessage);
                
                // Reset form after 5 seconds for demo
                setTimeout(function() {
                    contactForm.reset();
                    contactForm.style.display = 'block';
                    successMessage.remove();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 5000);
            }, 1500);
        });
    }
    
    // Handle Inquiry Modal Form
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const product = document.getElementById('modalProductName').textContent;
            const formData = new FormData(inquiryForm);
            
            // Close modal
            if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'visible';
            }
            
            // Show confirmation toast
            showToast(`Inquiry for ${product} sent successfully! We will contact you shortly.`);
            
            // Reset form
            inquiryForm.reset();
        });
    }
    
    // Toast notification function
    function showToast(message) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed; bottom: 100px; left: 50%; transform: translateX(-50%);
            background: #0A2540; color: white; padding: 16px 28px; border-radius: 8px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2); z-index: 3000; max-width: 90%;
            text-align: center; font-size: 0.95rem;
        `;
        toast.innerHTML = message;
        document.body.appendChild(toast);
        
        setTimeout(function() {
            toast.style.transition = 'all 0.4s ease';
            toast.style.opacity = '0';
            setTimeout(function() {
                toast.remove();
            }, 400);
        }, 4500);
    }
    
    // WhatsApp Button Click Analytics (optional)
    const whatsappButtons = document.querySelectorAll('.btn-whatsapp, .whatsapp-float');
    whatsappButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Could add tracking here in real implementation
            console.log('%c[Analytics] WhatsApp inquiry initiated', 'color:#25D366');
        });
    });
    
    // Add subtle animation to product cards on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.product-card').forEach(card => {
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        card.style.opacity = '0.95';
        observer.observe(card);
    });
    
    // Keyboard accessibility for modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal && modal.style.display === 'flex') {
            modal.style.display = 'none';
            document.body.style.overflow = 'visible';
        }
    });
    
    console.log('%c[TBAISA] Premium export website initialized successfully', 'color:#C9A227');
});