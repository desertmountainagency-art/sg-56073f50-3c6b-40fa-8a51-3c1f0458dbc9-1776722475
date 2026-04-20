import { Toaster } from "@/components/ui/toaster";
import { Navigation } from "@/components/Navigation";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  
  // Pages that should not show navigation (like auth pages)
  const noNavPages = ["/login", "/signup", "/reset-password"];
  const showNav = !noNavPages.includes(router.pathname);

  return (
    <>
      {showNav && <Navigation />}
      <main className={showNav ? "lg:pl-72" : ""}>
        <div className={showNav ? "pt-16 lg:pt-0" : ""}>
          <Component {...pageProps} />
        </div>
      </main>
      <Toaster />
    </>
  );
}