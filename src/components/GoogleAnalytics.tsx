import Script from 'next/script';

/**
 * Google Analytics Component — Google Tag (gtag.js)
 * Placé juste après <head> sur toutes les pages via le layout racine.
 * ID: G-5RZSPLFGEB
 */
export default function GoogleAnalytics() {
  return (
    <>
      {/* Google tag (gtag.js) */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-5RZSPLFGEB"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-5RZSPLFGEB');
        `}
      </Script>
    </>
  );
}
