document.addEventListener('DOMContentLoaded', function() {
  // Handle promo code application
  const promoForm = document.querySelector('.promo-form');
  if (promoForm) {
    promoForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const promoInput = document.getElementById('promo-code');
      const promoCode = promoInput.value.toUpperCase().trim();
      
      if (promoCode === 'RUBY50') {
        alert('Promo code applied! You get 50% off your purchase.');
        promoInput.value = '';
      } else if (promoCode) {
        alert('Invalid promo code. Please try again.');
      }
    });
  }

  // Handle form submissions
  const authForm = document.querySelector('.auth-form');
  if (authForm) {
    authForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you! Please check your email.');
      authForm.reset();
    });
  }

  // Handle payment buttons
  const purchaseButtons = document.querySelectorAll('.btn-purchase');
  purchaseButtons.forEach(button => {
    button.addEventListener('click', function() {
      const rankName = this.closest('.payment-card').querySelector('h4').textContent;
      alert(`Thank you for your interest in ${rankName}! Proceeding to checkout...`);
    });
  });
});
