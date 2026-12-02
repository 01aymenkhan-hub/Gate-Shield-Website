import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ContactModalProvider } from '@/components/common/ContactModal';
import { CurrencyProvider } from '@/components/common/CurrencyProvider';
import { FloatingContactButtons } from '@/components/common/FloatingContactButtons';

export const PageShell: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <CurrencyProvider>
      <ContactModalProvider>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingContactButtons />
      </ContactModalProvider>
    </CurrencyProvider>
  );
};
