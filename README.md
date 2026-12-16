# Singapore Airlines Virtual Website

Premium responsive website foundation for a Roblox PTFS virtual airline community.

**Slogan:** Fly Better. Fly Together.

## Pages
- `index.html` — Homepage
- `flights.html` — Flight programme
- `destinations.html` — Network
- `fleet.html` — Aircraft reference
- `experience.html` — Community experience
- `careers.html` — Pilot, cabin crew and department pathways
- `booking.html` — Virtual booking request prototype
- `reviews.html` — Feedback prototype
- `admin/index.html` — Local staff dashboard prototype

## Visual experience
- Fifteen editorial content sections on each main public page (home, flights, destinations, fleet, experience and careers).
- Premium white and light-blue liquid-glass styling with translucent surfaces, soft depth, rounded cards and responsive layouts.
- Destination photography is referenced from the separate `djblessingm-crypto/SOUT-IMAGE` repository. Aircraft photos showing another airline's livery are intentionally not used as Singapore Airlines Virtual fleet imagery.

## Structure
- `assets/css/style.css` — Shared responsive navy and gold design system
- `assets/js/app.js` — Shared navigation, page content and prototype forms
- `assets/js/admin.js` — Local dashboard preview
- `data/` — Initial fleet, destination and flight data

## Run locally
Open `index.html` in a modern browser. No build step is required.

## Current limitations
Booking and feedback forms use browser `localStorage` only. Data remains in that browser and is not sent to staff or a server. The staff dashboard has no authentication or server-side permissions and is only a visual prototype. Do not use it for real passenger data. Discord OAuth, live flight schedules, server database, production booking workflow and staff role permissions are not connected yet.

## Next stages
1. Confirm brand assets, image library and official Discord invite.
2. Complete image-led public-page design and test every page on desktop and mobile.
3. Build secure backend, database, staff authentication and role-based permissions.
4. Connect booking approvals, flight operations and Discord notifications.
5. Add audit logs, privacy controls, validation and production deployment.

## Independence notice
Singapore Airlines Virtual is an independent Roblox PTFS virtual airline/community project. It is not affiliated with, endorsed by, or operated by Singapore Airlines Limited or Roblox Corporation. All trademarks remain the property of their respective owners.

## Credits
Website foundation created for the Singapore Airlines Virtual website project.
