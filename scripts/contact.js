const emailDisclosure = document.querySelector('.footer-email');

emailDisclosure.addEventListener('toggle', () => {
  if (emailDisclosure.open) {
    emailDisclosure.querySelector('.footer-email-address').scrollIntoView({ block: 'nearest' });
  }
});
