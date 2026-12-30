import { content, fontClassName } from "@/config/design";
import { site } from "@/config/site";

const { seo } = site;

export const metadata = {
  metadataBase: new URL(site.url),
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: seo.title,
    description: seo.description,
    locale: seo.locale,
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  ...(seo.googleVerification && { verification: { google: seo.googleVerification } }),
};

export const viewport = { themeColor: content.brand.background };

const colors = Object.fromEntries(Object.entries(content.colors).map(([k, v]) => [`--${k}`, v]));

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontClassName()} style={colors}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
