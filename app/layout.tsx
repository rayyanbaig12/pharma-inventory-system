import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  title: 'Core SaaS Healthcare',
  description: 'Healthcare SaaS admin panel built with Next.js and TypeScript.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Script id="strip-extension-hydration-attrs" strategy="beforeInteractive">
          {`(() => {
            const strip = (root = document) => {
              root.querySelectorAll?.('[bis_skin_checked]').forEach((element) => {
                element.removeAttribute('bis_skin_checked');
              });
            };

            strip();

            const observer = new MutationObserver((mutations) => {
              mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'bis_skin_checked') {
                  mutation.target.removeAttribute('bis_skin_checked');
                }

                mutation.addedNodes.forEach((node) => {
                  if (node.nodeType === Node.ELEMENT_NODE) {
                    node.removeAttribute?.('bis_skin_checked');
                    strip(node);
                  }
                });
              });
            });

            observer.observe(document.documentElement, {
              attributeFilter: ['bis_skin_checked'],
              attributes: true,
              childList: true,
              subtree: true,
            });

            window.addEventListener('load', () => observer.disconnect(), { once: true });
          })();`}
        </Script>
        {children}
      </body>
    </html>
  );
}
