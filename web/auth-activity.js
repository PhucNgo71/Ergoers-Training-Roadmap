(() => {
 const interval = 60_000;
 let lastAttempt = 0;
 let pending = false;

 async function noteActivity(event) {
  if (!event.isTrusted || document.visibilityState !== 'visible' || pending) return;
  const now = Date.now();
  if (now - lastAttempt < interval) return;
  lastAttempt = now;
  pending = true;
  try {
   await fetch('/auth/activity', {
    method: 'POST', credentials: 'same-origin', cache: 'no-store', redirect: 'error',
    signal: AbortSignal.timeout(35_000),
   });
  } catch {
   // Keep the open training page and its drafts available during a retry.
  } finally {
   pending = false;
  }
 }

 for (const event of ['pointerdown', 'keydown', 'wheel']) {
  document.addEventListener(event, noteActivity, {capture: true, passive: true});
 }
})();
