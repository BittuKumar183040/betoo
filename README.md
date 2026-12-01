# Betoo product studio

Betoo’s company profile and product index, built with Next.js App Router and Tailwind CSS. The Next.js application adapts the AstroWind starter’s semantic theme tokens. The upstream license is in LICENSE-AstroWind.md.

## Run locally

Use Node.js 22.22.3 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To build the static website, run `npm run build` and deploy the generated `out/` directory to a static web host.

## Make it yours

- Edit the product names, descriptions, and destinations in the `products` array in `app/page.jsx`. The maker biography and studio introduction are in the same file.
- Update the title and description in `app/layout.jsx`.
- Change the colors and responsive layouts in `app/globals.css`. AstroWind’s theme token mapping lives in `app/astrowind.css`.
- The studio mascot is an illustration. The 3D study in the Bexyzo card is a portfolio interaction built with Three.js and React Three Fiber. Drag the study or focus it and use the arrow keys to rotate it.
- The GaneshQR illustration includes a QR code pointing to the live product. Regenerate the QR image when changing that destination.
- GSAP handles the introduction animation and respects reduced-motion preferences. Lucide React provides the interface icons.
