import ContactDock from "@/components/site/ContactDock";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import QuoteDialog from "@/components/site/QuoteDialog";
import RevealObserver from "@/components/site/RevealObserver";
import ScrollScenes from "@/components/site/ScrollScenes";
import TopBar from "@/components/site/TopBar";

export default function PageShell({ children }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <TopBar />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <ContactDock />
      <QuoteDialog />
      <RevealObserver />
      <ScrollScenes />
    </>
  );
}
