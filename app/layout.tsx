import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import ContactIntentTracking from "@/components/analytics/ContactIntentTracking";
import { googleAdsId } from "@/lib/analytics/google-ads";
import { siteConfig } from "@/config/site";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import MobileStickyCTA from "@/components/layout/MobileStickyCTA";
import OrganizationSchema from "@/components/schema/OrganizationSchema";
import WebsiteSchema from "@/components/schema/WebsiteSchema";
import LocalBusinessSchema from "@/components/schema/LocalBusinessSchema";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Vetifaction | Mobile In-Home Veterinarian", template: "%s | Vetifaction" },
  description: siteConfig.description,
  // Canonical URLs belong to individual pages, never the shared root layout.
  icons: {
    icon: [
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="vetifaction-google-tag-manager" strategy="beforeInteractive">
          {`(function(w,d,s,l,i){
            w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
            var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
            j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-WWPGFWH7');`}
        </Script>
        <Script id="vetifaction-google-ads-init" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
            window.gtag('js', new Date());
            window.gtag('config', '${googleAdsId}', { allow_ad_personalization_signals: false });`}
        </Script>
        <link rel="preload" href="/fonts/5c0c2bcbaa4149ca-s.p.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/7b89a4fd5e90ede0-s.p.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WWPGFWH7"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <Script id="vetifaction-google-ads-loader" src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`} strategy="afterInteractive" />
        <ContactIntentTracking />
        <OrganizationSchema />
        <WebsiteSchema />
        <LocalBusinessSchema />
        <a
          href="#main-content"
          className="focus-ring sr-only z-[100] rounded-lg bg-white px-4 py-3 text-vet-deepTeal focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <MobileStickyCTA />
      </body>
    </html>
  );
}
