# States & Capitals: US Map Quiz (iOS)

The web page is `index.html` (works in any browser: https://mikemcmah2.github.io/capitals/). The iOS app wraps it with Capacitor.

**On a Mac (Xcode 16+, Node 24+):**
```bash
git clone https://github.com/mikemcmah2/mikemcmah2.github.io.git
cd mikemcmah2.github.io/capitals
npm install
npm run sync
npm run open
```
In Xcode: App target → Signing & Capabilities → your team. Then Product → Archive → Distribute App → App Store Connect.

Listing text, privacy answers and screenshots: `store/`.
Map outlines: U.S. Census Bureau (public domain) via us-atlas.
