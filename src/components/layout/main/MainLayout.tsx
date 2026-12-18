import HeaderWrapper from "./HeaderWrapper";
import Footer from "./Footer";

interface MainLayoutProps {
  children: React.ReactNode;
  bulletinUrl?: string;
}

export default function MainLayout({ children, bulletinUrl }: MainLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWrapper bulletinUrl={bulletinUrl} />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
