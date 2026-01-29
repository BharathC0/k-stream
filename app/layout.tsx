import { WalletProvider } from './context/WalletContext';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0b0e11]">
        <WalletProvider>
          {children}
        </WalletProvider>
      </body>
    </html>
  );
}
