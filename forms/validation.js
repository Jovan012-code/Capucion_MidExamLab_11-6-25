document.addEventListener('DOMContentLoaded', () => {
   const form = document.getElementById('registrationForm');
   const fullNameInput = document.getElementById('fullName');
   const emailInput = document.getElementById('email');
   const passwordInput = document.getElementById('password');
   const outputContainer = document.getElementById('outputContainer');
   const userDataOutput = document.getElementById('userDataOutput');

   // Helper function to show/hide error messages and set validation classes
   function setValidationState(inputElement, errorMessageElement, isValid, message) {
       inputElement.classList.remove('invalid', 'valid');
       errorMessageElement.classList.remove('show');
       errorMessageElement.textContent = message;

       if (isValid) {
           inputElement.classList.add('valid');
       } else {
           inputElement.classList.add('invalid');
           errorMessageElement.classList.add('show');
       }
   }

   // Validation functions
   function validateName() {
       const value = fullNameInput.value.trim();
       const isValid = value.length >= 3;
       setValidationState(fullNameInput, document.getElementById('nameError'), isValid, 'Your Full Name must be at least 3 characters.');
       return isValid;
   }

   function validateEmail() {
       const value = emailInput.value.trim();
       const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
       const isValid = emailPattern.test(value);
       setValidationState(emailInput, document.getElementById('emailError'), isValid, 'Please enter a valid email address (e.g., user@domain.com).');
       return isValid;
   }

   function validatePassword() {
       const value = passwordInput.value;
       const isLongEnough = value.length >= 6;
       const hasNumber = /\d/.test(value);
       const isValid = isLongEnough && hasNumber;
       
       let message = 'Password must be 6+ characters long AND include at least one number.';
       setValidationState(passwordInput, document.getElementById('passwordError'), isValid, message);
       return isValid;
   }

   // Add real-time validation on input change/blur
   fullNameInput.addEventListener('input', validateName);
   emailInput.addEventListener('input', validateEmail);
   passwordInput.addEventListener('input', validatePassword);
   
   // Form submission handler
   form.addEventListener('submit', (event) => {
       event.preventDefault(); 
       outputContainer.classList.remove('show');

       // Run all validations
       const isNameValid = validateName();
       const isEmailValid = validateEmail();
       const isPasswordValid = validatePassword();

       if (isNameValid && isEmailValid && isPasswordValid) {
           
           // Capture the data
           const name = fullNameInput.value.trim();
           const email = emailInput.value.trim();

           // Display the data in the output container
           userDataOutput.innerHTML = `
               <p>Welcome, <strong>${name}</strong>!</p>
               <p>Your registered email is: <strong>${email}</strong></p>
           `;
           
           // Show the output container
           outputContainer.classList.add('show');

           // Reset the form and validation classes
           form.reset(); 
           [fullNameInput, emailInput, passwordInput].forEach(input => {
               input.classList.remove('valid');
           });

       } else {
           console.log("Form submission blocked due to validation errors.");
       }
   });
});