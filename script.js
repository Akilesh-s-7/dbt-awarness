// DBT Status Checker functionality
document.addEventListener('DOMContentLoaded', function() {
  const aadhaarInput = document.getElementById('aadhaar-digits');
  const accountInput = document.getElementById('account-digits');
  const checkButton = document.getElementById('check-status-btn');
  const resultSection = document.getElementById('verification-result');
  const statusBadge = document.getElementById('status-badge');
  const bankName = document.getElementById('bank-name');
  const nextSteps = document.getElementById('next-steps');

  // Mock verification logic (same as original)
  function mockVerification(aadhaar, account) {
    const hash = (aadhaar + account).split('').reduce((a, b) => a + b.charCodeAt(0), 0);
    const status = hash % 3;

    const banks = ["SBI", "HDFC Bank", "ICICI Bank", "Axis Bank", "PNB"];
    const bank = banks[hash % banks.length];

    if (status === 0) {
      return {
        aadhaarLinked: true,
        dbtEnabled: true,
        bankName: bank,
        nextSteps: [
          "✅ Your account is fully ready for DBT transfers",
          "You will automatically receive scholarship payments",
          "Keep your mobile number updated with the bank"
        ]
      };
    } else if (status === 1) {
      return {
        aadhaarLinked: true,
        dbtEnabled: false,
        bankName: bank,
        nextSteps: [
          "Visit your bank branch with Aadhaar card",
          "Request DBT enablement for your account",
          "Submit Aadhaar consent form",
          "Process typically takes 2-3 working days"
        ]
      };
    } else {
      return {
        aadhaarLinked: false,
        dbtEnabled: false,
        bankName: bank,
        nextSteps: [
          "Visit your bank branch immediately",
          "Carry original Aadhaar card and bank passbook",
          "Request Aadhaar seeding for your account",
          "Enable DBT after Aadhaar linking is complete"
        ]
      };
    }
  }

  function getStatus(result) {
    if (result.aadhaarLinked && result.dbtEnabled) {
      return { type: "success", text: "DBT Enabled Account" };
    } else if (result.aadhaarLinked && !result.dbtEnabled) {
      return { type: "warning", text: "Aadhaar Linked Only" };
    } else {
      return { type: "error", text: "Not Aadhaar Seeded" };
    }
  }

  function updateButtonState() {
    const aadhaarValid = aadhaarInput.value.length === 12;
    const accountValid = accountInput.value.length === 16;
    checkButton.disabled = !(aadhaarValid && accountValid);
  }

  // Input validation
  aadhaarInput.addEventListener('input', function(e) {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 12);
    updateButtonState();
  });

  accountInput.addEventListener('input', function(e) {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 16);
    updateButtonState();
  });

  // Check status
  checkButton.addEventListener('click', function() {
    const aadhaar = aadhaarInput.value;
    const account = accountInput.value;

    if (aadhaar.length !== 12 || account.length !== 16) return;

    // Show loading
    checkButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Checking...';
    checkButton.disabled = true;

    // Simulate API delay
    setTimeout(() => {
      const result = mockVerification(aadhaar, account);
      const status = getStatus(result);

      // Update UI
      bankName.textContent = result.bankName;
      statusBadge.className = `badge status-${status.type}`;
      statusBadge.textContent = status.text;

      nextSteps.innerHTML = result.nextSteps.map(step => `<li>${step}</li>`).join('');

      resultSection.classList.remove('d-none');

      // Reset button
      checkButton.innerHTML = 'Check DBT Status';
      checkButton.disabled = false;
    }, 1500);
  });

  // Smooth scrolling for navigation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Mobile menu toggle (if needed)
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function() {
      navMenu.classList.toggle('show');
    });
  }

  // Initialize
  updateButtonState();
});
