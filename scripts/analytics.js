if (location.hostname === 'matthewvanbommel.com' || location.hostname === 'www.matthewvanbommel.com') {
  const measurementId = 'G-F2G6EC2ZFM';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);

  const analytics = document.createElement('script');
  analytics.async = true;
  analytics.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(analytics);
}
