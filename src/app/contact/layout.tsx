// app/contact/layout.tsx
import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Contact Us | CloudTach",
  description: "Tell CloudTach about your website, app or AI project. Send a message or book a 30-minute call.",
  keywords: 'contact cloudtach, cloud tach, cloud tech, web design, custom website development, responsive web design...',
  robots:'index, follow',
  alternates: {
    canonical: 'https://www.cloudtach.com/contact'
  }
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  // This is a simple wrapper layout that just passes children through
  return <>{children}</>;
}