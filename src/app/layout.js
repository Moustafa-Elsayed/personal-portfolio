import './globals.css';
import {Shell} from '../components/portfolio/shell';

export const metadata = {
  title: 'Mostafa Elsayed - Frontend Developer',
  description: 'Personal portfolio of Mostafa Elsayed, Frontend Developer building ERP, B2B and e-commerce interfaces with React, Next.js and TypeScript.',
};

export default function RootLayout({children}){
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
