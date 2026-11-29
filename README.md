# Project Comeback web edition

Static, offline-capable PWA. Publish these files at the root of a GitHub Pages repository (Settings → Pages → Deploy from a branch → main / root). Open the published HTTPS URL on Android in Chrome and choose Install app or Add to Home screen.

For future releases replace index.html, preserve the localStorage key, and increment the service-worker cache name when changing offline assets. Updates are fetched on online navigation/relaunch; no automatic interruption of an active workout.

The app stores training data locally, not in the repository. Export a JSON backup from your existing HTML version and import into the hosted version via History. Browser storage is scoped to the website and can be cleared; keep backups. Do not commit any progress backup or private information to the repository. Public GitHub Pages hosting exposes app code and its generic rehab content to visitors. It does not automatically synchronize data across devices.

Not a clinical protocol. All existing safety checkpoints remain in place.
