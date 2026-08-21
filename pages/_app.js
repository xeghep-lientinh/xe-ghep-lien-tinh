import Head from 'next/head';
import Script from 'next/script';
import '../styles/globals.css';
import { SITE_CONFIG } from '../config/site';

export default function App({ Component, pageProps }) {
  return <><Head>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#121212" />
    <meta name="google-site-verification" content="7E79W30YIFDOcLTAqwii54Ge5NHcPdHlMWSR14rVqrk" />
    <title>{SITE_CONFIG.ten_nha_xe}</title>
    <meta name="description" content="Xe ghép liên tỉnh Thái Bình - Hà Nội - Hưng Yên. Đón trả tận nơi, đặt xe nhanh 24/7." />
  </Head>
  <Script id="google-tag" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE_CONFIG.googlePixel}');`}</Script>
  <Script id="facebook-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${SITE_CONFIG.facebookPixel}');fbq('track','PageView');`}</Script>
  <Script id="tiktok-pixel" strategy="afterInteractive">{`(function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=['page','track','identify'];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e){var n='https://analytics.tiktok.com/i18n/pixel/events.js?sdkid='+e;var s=d.createElement('script');s.async=true;s.src=n;d.head.appendChild(s)};ttq.load('${SITE_CONFIG.tiktokPixel}');ttq.page()})(window,document,'ttq');`}</Script>
  <Component {...pageProps} />
  </>;
}
