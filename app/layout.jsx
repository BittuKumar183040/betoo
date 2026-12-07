import '@fontsource/barlow-condensed/latin-800.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-700.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import './globals.css';
export const metadata = {
 title: 'Betoo — Independent Product Studio',
 description: 'Explore Bexyzo for 3D visualization, GaneshQR for dynamic codes, and Slip Arrow, an ocean-themed puzzle game by Betoo.',
};
export default function Layout({children}) {
 return <html lang="en"><body>{children}</body></html>;
}
