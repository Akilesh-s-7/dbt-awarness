document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('scholarship-form');

  // Helper function to validate Aadhaar number (12 digits)
  function validateAadhaar(aadhaar) {
    return /^\d{12}$/.test(aadhaar);
  }

  // Helper function to validate mobile number (10 digits)
  function validateMobile(mobile) {
    return /^\d{10}$/.test(mobile);
  }

  // Helper function to validate email
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  // Helper function to validate IFSC code (11 characters, alphanumeric)
  function validateIFSC(ifsc) {
    return /^[A-Za-z]{4}\d{7}$/.test(ifsc);
  }

  // Helper function to validate PIN code (6 digits)
  function validatePinCode(pin) {
    return /^\d{6}$/.test(pin);
  }

  // Confirm bank account numbers match
  function validateAccountMatch(acc1, acc2) {
    return acc1 === acc2;
  }

  // Enable submit button only after seeding check enables radio button
  const submitBtn = document.getElementById('submit-application-btn');
  submitBtn.disabled = true;

  // Check if seeding has been checked and enable radio if so
  const seedingVerifiedRadio = document.getElementById('seeding-verified');
  if (localStorage.getItem('seedingChecked') === 'true') {
    seedingVerifiedRadio.disabled = false;
  }

  // Enable submit button when radio is checked
  seedingVerifiedRadio.addEventListener('change', function() {
    if (this.checked) {
      submitBtn.disabled = false;
    } else {
      submitBtn.disabled = true;
    }
  });

  // Enable radio buttons after seeding check (for compatibility)
  function enableRadioButtons() {
    seedingVerifiedRadio.disabled = false;
  }

  // Form submission handler
  form.addEventListener('submit', function(event) {
    event.preventDefault();

    let valid = true;

    // Clear previous validation states
    form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));

    // Validate required fields
    const aadhaar = form.querySelector('#aadhaar');
    if (!validateAadhaar(aadhaar.value.trim())) {
      aadhaar.classList.add('is-invalid');
      valid = false;
    }

    const mobile = form.querySelector('#mobile');
    if (!validateMobile(mobile.value.trim())) {
      mobile.classList.add('is-invalid');
      valid = false;
    }

    const email = form.querySelector('#email');
    if (!validateEmail(email.value.trim())) {
      email.classList.add('is-invalid');
      valid = false;
    }

    const accountNumber = form.querySelector('#account-number');
    const confirmAccount = form.querySelector('#confirm-account');
    if (!validateAccountMatch(accountNumber.value.trim(), confirmAccount.value.trim())) {
      confirmAccount.classList.add('is-invalid');
      valid = false;
    }

    const ifsc = form.querySelector('#ifsc-code');
    if (!validateIFSC(ifsc.value.trim())) {
      ifsc.classList.add('is-invalid');
      valid = false;
    }

    const permanentPin = form.querySelector('#permanent-pincode');
    if (!validatePinCode(permanentPin.value.trim())) {
      permanentPin.classList.add('is-invalid');
      valid = false;
    }

    const correspondencePin = form.querySelector('#correspondence-pincode');
    if (!validatePinCode(correspondencePin.value.trim())) {
      correspondencePin.classList.add('is-invalid');
      valid = false;
    }

    // Check declaration checkbox
    const declaration = form.querySelector('#declaration');
    if (!declaration.checked) {
      declaration.classList.add('is-invalid');
      valid = false;
    } else {
      declaration.classList.remove('is-invalid');
    }

    if (!valid) {
      // Scroll to first invalid field
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // If all validations pass, submit the form (for demo, just alert)
    alert('Application submitted successfully!');

    // Optionally, reset the form
    form.reset();
  });

  // Copy permanent address to correspondence address if checkbox checked
  const sameAddressCheckbox = form.querySelector('#same-address');
  sameAddressCheckbox.addEventListener('change', function() {
    if (this.checked) {
      form.querySelector('#correspondence-address').value = form.querySelector('#permanent-address').value;
      form.querySelector('#correspondence-address2').value = form.querySelector('#permanent-address2').value;
      form.querySelector('#correspondence-city').value = form.querySelector('#permanent-city').value;
      form.querySelector('#correspondence-district').value = form.querySelector('#permanent-district').value;
      form.querySelector('#correspondence-state').value = form.querySelector('#permanent-state').value;
      form.querySelector('#correspondence-pincode').value = form.querySelector('#permanent-pincode').value;
      form.querySelector('#correspondence-phone').value = form.querySelector('#permanent-phone').value;
    } else {
      form.querySelector('#correspondence-address').value = '';
      form.querySelector('#correspondence-address2').value = '';
      form.querySelector('#correspondence-city').value = '';
      form.querySelector('#correspondence-district').value = '';
      form.querySelector('#correspondence-state').value = '';
      form.querySelector('#correspondence-pincode').value = '';
      form.querySelector('#correspondence-phone').value = '';
    }
  });

  // Expose enableRadioButtons function globally for aadhar-seeding-script.js to call
  window.enableRadioButtons = enableRadioButtons;
});
