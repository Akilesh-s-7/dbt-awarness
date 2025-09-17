document.addEventListener('DOMContentLoaded', function() {
  const aadhaarInput = document.getElementById('aadhaar-seeding');
  const accountInput = document.getElementById('account-seeding');
  const checkButton = document.getElementById('check-seeding-btn');
  const resultSection = document.getElementById('seeding-result');
  const statusBadge = document.getElementById('seeding-status-badge');
  const bankName = document.getElementById('seeding-bank-name');
  const seedingDetails = document.getElementById('seeding-details');
  const nextSteps = document.getElementById('seeding-next-steps');
  const linkContainer = document.getElementById('seeding-link-container');

  // Mock seeding verification logic
  function mockSeedingVerification(aadhaar, account) {
    const hash = (aadhaar + account).split('').reduce((a, b) => a + b.charCodeAt(0), 0);
    const status = hash % 3;

    const banks = ["SBI", "HDFC Bank", "ICICI Bank", "Axis Bank", "PNB"];
    const bank = banks[hash % banks.length];

    if (status === 0) {
      return {
        seeded: true,
        bankName: bank,
        details: [
          "✅ Aadhaar is seeded with your bank account"
        ]
      };
    } else if (status === 1) {
      return {
        seeded: false,
        bankName: bank,
        details: [
          "❌ Aadhaar not seeded with bank account"
        ]
      };
    } else {
      return {
        seeded: false,
        bankName: bank,
        details: [
          "⚠️ Seeding status unclear"
        ]
      };
    }
  }

  function getSeedingStatus(result) {
    if (result.seeded) {
      return { type: "success", text: "Aadhaar Seeded" };
    } else {
      return { type: "error", text: "Not Seeded" };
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

  // Check seeding status
  checkButton.addEventListener('click', function() {
    const aadhaar = aadhaarInput.value;
    const account = accountInput.value;

    if (aadhaar.length !== 12 || account.length !== 16) return;

    // Show loading
    checkButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Checking...';
    checkButton.disabled = true;

    // Simulate API delay
    setTimeout(() => {
      const result = mockSeedingVerification(aadhaar, account);
      const status = getSeedingStatus(result);

      // Update UI
      bankName.textContent = result.bankName;
      statusBadge.className = `badge status-${status.type}`;
      statusBadge.textContent = status.text;

      seedingDetails.innerHTML = result.details.map(detail => `<li>${detail}</li>`).join('');

      // Show only bank details and seeded status, add "Know more about DBT" button
      if (!result.seeded) {
        linkContainer.innerHTML = '<a href="index.html" class="btn btn-primary mt-3" id="know-more-dbt-btn">Know more about DBT</a>';
        // Disable form submission until user visits index.html (simulate by disabling check button)
        checkButton.disabled = true;
      } else {
        linkContainer.innerHTML = '';
        // Enable form submission (simulate by enabling check button)
        checkButton.disabled = false;
        // Set flag that seeding has been checked and is seeded
        localStorage.setItem('seedingChecked', 'true');
      }

      resultSection.classList.remove('d-none');

      // Reset button text if enabled
      if (!checkButton.disabled) {
        checkButton.innerHTML = '<i class="bi bi-check-circle me-2"></i>Check Aadhaar Seeding Status';
      }

      // Add event listener to "Know more about DBT" button to set localStorage flag
      const knowMoreBtn = document.getElementById('know-more-dbt-btn');
      if (knowMoreBtn) {
        knowMoreBtn.addEventListener('click', () => {
          localStorage.setItem('visitedDBTInfo', 'true');
        });
      }
    }, 1500);
  });

  // Initialize
  updateButtonState();
});
