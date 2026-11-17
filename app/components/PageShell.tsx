import Navbar from "./Navbar";
import Footer from "./Footer";

export default function PageShell({ children, overlayHeader = false }: { children: React.ReactNode; overlayHeader?: boolean }) {
  return (
    <>
      <Navbar overlay={overlayHeader} />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
