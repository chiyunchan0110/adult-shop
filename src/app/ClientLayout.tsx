'use client';

import AgeVerification from './components/AgeVerification';
import Navbar from './components/Navbar';
import { CartProvider } from './components/CartContext';
import { AuthProvider } from './components/AuthContext';
import { WishlistProvider } from './components/WishlistContext';
import CartSidebar from './components/CartSidebar';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <AgeVerification />
          <Navbar />
          <main className="pt-16">
            {children}
          </main>
          <CartSidebar />
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}
