// Authentication related functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize forms
    if (document.getElementById('login-form')) {
        initLoginForm();
    }
    
    if (document.getElementById('signup-form')) {
        initSignupForm();
    }
    
    // Display any messages from URL parameters
    displayMessages();
});

function initLoginForm() {
    const form = document.getElementById('login-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const username = form.querySelector('#username').value.trim();
        const password = form.querySelector('#password').value.trim();
        
        // Client-side validation
        if (!username || !password) {
            showAlert('Please fill in all fields', 'error');
            return;
        }
        
        // If validation passes, submit the form
        form.submit();
    });
}

function initSignupForm() {
    const form = document.getElementById('signup-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const fullName = form.querySelector('#full-name').value.trim();
        const email = form.querySelector('#email').value.trim();
        const password = form.querySelector('#password').value.trim();
        const confirmPassword = form.querySelector('#confirm-password').value.trim();
        
        // Validate inputs
        if (!fullName || !email || !password || !confirmPassword) {
            showAlert('Please fill in all fields', 'error');
            return;
        }
        
        if (password !== confirmPassword) {
            showAlert('Passwords do not match', 'error');
            return;
        }
        
        if (password.length < 6) {
            showAlert('Password must be at least 6 characters', 'error');
            return;
        }
        
        if (!validateEmail(email)) {
            showAlert('Please enter a valid email address', 'error');
            return;
        }
        
        // If validation passes, submit the form
        form.submit();
    });
    
    // Email validation helper
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
}

function displayMessages() {
    const urlParams = new URLSearchParams(window.location.search);
    const error = urlParams.get('error');
    const success = urlParams.get('success');
    
    if (error) {
        showAlert(error, 'error');
    }
    
    if (success) {
        showAlert(success, 'success');
    }
}

function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    // Position the alert at the top of the form
    const form = document.querySelector('form');
    if (form) {
        form.insertBefore(alertDiv, form.firstChild);
        
        // Remove alert after 5 seconds
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }
}