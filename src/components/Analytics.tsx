import Script from 'next/script';

/**
 * Google Analytics 4 loader.
 * Set NEXT_PUBLIC_GA4_MEASUREMENT_ID in your environment to activate.
 * Google Search Console verification is handled separately via a DNS TXT
 * record or the meta-tag method — no code change needed here.
 */
export default function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;

  if (!gaId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  );
}
