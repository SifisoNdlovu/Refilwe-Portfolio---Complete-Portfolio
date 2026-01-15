// Contact Form Handler
// Uses FormSubmit.co service to send emails to refilwe.mathebula@yahoo.com
// No signup required - works immediately!

(function() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent default form submission
            
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.textContent;
            const formData = new FormData(contactForm);
            
            // Show loading state
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            // Submit form using fetch
            fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(function(response) {
                if (response.ok) {
                    // Success
                    submitButton.textContent = 'Message Sent! ✓';
                    submitButton.style.backgroundColor = '#4caf50';
                    contactForm.reset();
                    
                    // Show success message
                    const successMessage = document.createElement('div');
                    successMessage.style.cssText = 'margin-top: 15px; padding: 12px; background-color: #4caf50; color: white; border-radius: 4px; text-align: center;';
                    successMessage.textContent = 'Thank you! Your message has been sent successfully.';
                    contactForm.appendChild(successMessage);
                    
                    // Remove success message after 5 seconds
                    setTimeout(function() {
                        successMessage.remove();
                    }, 5000);
                    
                    // Reset button after 5 seconds
                    setTimeout(function() {
                        submitButton.textContent = originalButtonText;
                        submitButton.style.backgroundColor = '';
                        submitButton.disabled = false;
                    }, 5000);
                } else {
                    throw new Error('Form submission failed');
                }
            })
            .catch(function(error) {
                // Error
                console.error('Form submission error:', error);
                submitButton.textContent = 'Error - Try Again';
                submitButton.style.backgroundColor = '#f44336';
                
                // Reset button after 3 seconds
                setTimeout(function() {
                    submitButton.textContent = originalButtonText;
                    submitButton.style.backgroundColor = '';
                    submitButton.disabled = false;
                }, 3000);
            });
        });
    }
})();
