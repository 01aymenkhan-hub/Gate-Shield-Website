import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ContactModalProvider } from '@/components/common/ContactModal';
import { FloatingContactButtons } from '@/components/common/FloatingContactButtons';

export const PageShell: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <ContactModalProvider>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <FloatingContactButtons />
    </ContactModalProvider>
  );
};
