import { ReactNode } from 'react';
import '../index.css';
import { ThemeProvider } from '../context/ThemeContext';
import { QuoteProvider } from '../context/QuoteContext';

export const metadata = {
  title: 'Quote Dashboard',
  description: 'Discover the beauty in every word saved.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <QuoteProvider>
            {children}
          </QuoteProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
