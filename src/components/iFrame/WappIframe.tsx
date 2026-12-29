"use client";
import { useEffect } from "react";

declare global {
  interface Window {
    CreateWhatsappChatWidget?: (options:any) => void;
  }
}
export default function WhatsAppWidget() {
  useEffect(() => {
    const url = "https://edna.io/wp-content/plugins/whatsapp-widget-generator/js/generator.js?34180";
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = url;

    script.onload = () => {
      if (typeof window.CreateWhatsappChatWidget !== "undefined") {
        window.CreateWhatsappChatWidget({
          host: "https://edna.io",
          enabled: true,
          chatButtonSetting: {
            backgroundColor: "#0cc144",
            ctaText: "",
            icon: "whatsapp",
            position: "right",
          },
          brandSetting: {
            backgroundColor: "#085b53",
            brandImg: "https://i.ibb.co/dsHMzxGr/FF-3.png",
            brandName: "Cloudtach",
            brandSubTitle: "Typically replies within a minute",
            ctaText: "Start Chat",
            phoneNumber: "14065059474",
            welcomeText: "Hi There, \n\nHow can I help you?",
          },
        });
      }
    };

    // Load on the visitor's first move, tap, scroll or key press, so the chat files don't slow the page.
    const events = ["pointermove", "pointerdown", "touchstart", "scroll", "keydown"];
    const stop = () => events.forEach((name) => window.removeEventListener(name, load));
    const load = () => {
      stop();
      document.body.appendChild(script);
    };
    events.forEach((name) => window.addEventListener(name, load, { passive: true }));

    return () => {
      stop();
      script.remove();
    };
  }, []);

  return null; // No visible component, just injecting the script
}
