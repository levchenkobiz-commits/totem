const route = document.body.dataset.qrRoute;

async function openDestination() {
  const response = await fetch('../destinations.json', { cache: 'no-store' });
  if (!response.ok) return;

  const config = await response.json();
  if (typeof config?.[route] !== 'string') return;

  const destination = new URL(config[route]);
  if (destination.protocol !== 'https:' || destination.username || destination.password) return;

  const currentPath = location.pathname.replace(/\/(?:index\.html)?$/, '');
  const targetPath = destination.pathname.replace(/\/(?:index\.html)?$/, '');
  if (destination.origin === location.origin && targetPath === currentPath) return;

  location.replace(destination);
}

openDestination().catch(() => {
  // The page stays usable when a destination is missing or unavailable.
});
