document.addEventListener('DOMContentLoaded', () => {
    
    // 1. DATA PROCESSING: Store form data in an object
    const formData = {
        fullName: '',
        email: '',
        phone: '',
        contactMethod: '',
        role: '',
        motivation: ''
    };

    // DOM Elements
    const form = document.getElementById('applicationForm');
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const roleInput = document.getElementById('role');
    const motivationInput = document.getElementById('motivation');
    const termsCheckbox = document.getElementById('terms');
    const contactRadios = document.getElementsByName('contactMethod');
    const finalMessage = document.getElementById('finalMessage');

    // 2. DISPLAY: Function to update the Live Summary
    function updateSummary() {
        document.getElementById('s-name').textContent = formData.fullName || '---';
        document.getElementById('s-email').textContent = formData.email || '---';
        document.getElementById('s-phone').textContent = formData.phone || '---';
        document.getElementById('s-method').textContent = formData.contactMethod || '---';
        document.getElementById('s-role').textContent = formData.role || '---';
        document.getElementById('s-motivation').textContent = formData.motivation || '---';
    }

    // 3. INTERACTIVITY & VALIDATION: Real-time feedback
    
    // Name Validation
    nameInput.addEventListener('input', (e) => {
        formData.fullName = e.target.value;
        updateSummary();
        
        const errorSpan = document.getElementById('nameError');
        if (formData.fullName.trim() === '') {
            errorSpan.textContent = 'Name is required.';
            nameInput.classList.add('invalid');
        } else {
            errorSpan.textContent = '';
            nameInput.classList.remove('invalid');
        }
    });

    // Email Validation (Regex)
    emailInput.addEventListener('input', (e) => {
        formData.email = e.target.value;
        updateSummary();

        const errorSpan = document.getElementById('emailError');
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simple email regex
        
        if (formData.email.trim() === '') {
            errorSpan.textContent = 'Email is required.';
        } else if (!emailPattern.test(formData.email)) {
            errorSpan.textContent = 'Please enter a valid email format.';
            emailInput.classList.add('invalid');
        } else {
            errorSpan.textContent = '';
            emailInput.classList.remove('invalid');
        }
    });

    // Phone (Update only)
    phoneInput.addEventListener('input', (e) => {
        formData.phone = e.target.value;
        updateSummary();
    });

    // Role (Update only)
    roleInput.addEventListener('change', (e) => {
        formData.role = e.target.value;
        updateSummary();
    });

    // Motivation (Update only)
    motivationInput.addEventListener('input', (e) => {
        formData.motivation = e.target.value;
        updateSummary();
    });

    // Preferred Contact Method (Radio Buttons)
    contactRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if(e.target.checked) {
                formData.contactMethod = e.target.value;
                updateSummary();
                document.getElementById('methodError').textContent = '';
            }
        });
    });

    // Terms Checkbox
    termsCheckbox.addEventListener('change', () => {
        const errorSpan = document.getElementById('termsError');
        if (termsCheckbox.checked) {
            errorSpan.textContent = '';
        }
    });

    // 4. SUBMISSION HANDLING
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Stop page reload

        let isValid = true;

        // Final check on required fields before submitting
        if (!formData.fullName) {
            document.getElementById('nameError').textContent = 'Name is required.';
            isValid = false;
        }
        
        // Final email check
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email || !emailPattern.test(formData.email)) {
            document.getElementById('emailError').textContent = 'Valid email is required.';
            isValid = false;
        }

        // Final Contact Method Check
        if (!formData.contactMethod) {
            document.getElementById('methodError').textContent = 'Please select a contact method.';
            isValid = false;
        }

        // Terms Check
        if (!termsCheckbox.checked) {
            document.getElementById('termsError').textContent = 'You must accept the terms.';
            isValid = false;
        }

        if (isValid) {
            // Success State
            form.style.display = 'none'; // Hide form
            document.querySelector('.summary-wrapper').style.flex = '1'; // Expand summary logic if needed, or leave as is
            
            finalMessage.className = 'success-box';
            finalMessage.classList.remove('hidden');
            finalMessage.innerHTML = `
                <h4>Application Received!</h4>
                <p>Thank you, <strong>${formData.fullName}</strong>.</p>
                <p>We will contact you via <strong>${formData.contactMethod}</strong> at <strong>${formData.contactMethod === 'Email' ? formData.email : formData.phone}</strong>.</p>
            `;
        }
    });
});