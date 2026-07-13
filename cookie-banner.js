document.addEventListener('DOMContentLoaded', () => {
  const banner = document.getElementById('cookie-banner');
  if (!banner) return;

  const acceptBtn = document.getElementById('cookie-accept');
  const declineBtn = document.getElementById('cookie-decline');

  const hideBanner = () => {
    banner.classList.add('is-hidden');
  };

  if (acceptBtn) {
    acceptBtn.addEventListener('click', hideBanner);
  }

  if (declineBtn) {
    declineBtn.addEventListener('click', hideBanner);
  }
});
