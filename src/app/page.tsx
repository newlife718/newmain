import Image from "next/image";
import { MdOutlineMenuBook } from "react-icons/md";
import { fetchPdfLinks } from "@/lib/fetchPdfLinks";
import { fetchContactInfo } from "@/lib/fetchContactInfo";
import { Metadata } from "next";
import { Suspense } from "react";
import Loading from "../components/Loading";

export const metadata: Metadata = {
  title: "St. John Vianney Roman Catholic Church",
  description: "A vibrant Roman Catholic Church serving the Flushing community",
  keywords: [
    "Catholic Church",
    "Flushing",
    "St. John Vianney",
    "Chinese Catholic",
    "Spanish Catholic",
  ],
  openGraph: {
    images: "/images/IMG_7280-v4x1.webp",
  },
};

import { HeroSection } from "@/components/sections/HeroSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default async function Page() {
  const contactData = await fetchContactInfo();

  // Add back PDF links fetching
  const pdfLinks = await fetchPdfLinks();
  const latestIssue = Array.from(pdfLinks.keys())[0];
  const latestPdfUrl = pdfLinks.get(latestIssue);

  return (
    <div className="min-h-screen bg-cream">
      <Suspense fallback={<Loading />}>
        <HeroSection altText="St. John Vianney Church Building" />
      </Suspense>

      {/* Bulletin Section */}
      <div className="bg-teal py-4 md:py-8 lg:hidden">
        <div className="container mx-auto px-4 md:px-8 lg:px-12">
          <div className="flex flex-row items-center justify-center gap-4 md:gap-8 lg:gap-12">
            <div>
              <a
                href={latestPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block hover:opacity-80 transition-opacity"
                aria-label="Download Weekly Bulletin PDF"
              >
                <MdOutlineMenuBook className="w-16 h-16  text-cream" />
              </a>
            </div>

            <div className="text-left">
              <p className="chinese-body text-cream mb-1 md:mb-2">
                閱讀堂訊，請點擊圖標
              </p>
              <p className="font-arial text-cream  mb-1 md:mb-2">
                Click icon for Bulletin
              </p>
              <p className="font-arial text-cream ">
                Haga clic en el ícono para el Boletín
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mission Statements Section */}
      <div className="container mx-auto px-4 md:px-8 lg:px-12 py-8 md:py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Chinese Mission */}
          <div>
            <h2 className="chinese-h1 font-bold text-2xl mb-4 text-teal">
              堂區使命宣告
            </h2>
            <p className="chinese-body  leading-relaxed text-teal mb-4">
              我們是一個充滿活力的天主教堂，努力向社區提供不同的服務，以便將來有更多的人認識耶穌基督的福音。
              聖事和傳統靈修的熱忱是增強我們與天主關係的主要途徑。歡迎所有的人加入我們信仰的團體並分享你們各自的天賦。
            </p>
            <a
              href="/chinese"
              className="chinese-h1 w-[200px] mx-auto sm:mx-0 flex justify-center  px-4 py-2 bg-golden text-cream rounded hover:bg-golden/90 transition-colors"
            >
              歡迎
            </a>
          </div>

          {/* English Mission */}
          <div>
            <h2 className="font-times text-2xl font-bold mb-4 text-teal">
              PARISH STATEMENT
            </h2>
            <p className="font-arial text-xl  leading-relaxed text-teal mb-4">
              St. John Vianney is a vibrant Roman Catholic Church reaching out
              to our diverse community so that all will come to know the message
              of Jesus Christ. Our commitment to our Sacramental and spiritual
              traditions enables us to grow stronger in our relationship with
              God. We welcome all to our family of Faith to share their
              individual talents.
            </p>
            <a
              href="/english"
              className="text-xl font-arial w-[200px] mx-auto sm:mx-0 flex justify-center px-4 py-2 bg-golden text-cream rounded hover:bg-golden/90 transition-colors"
            >
              Welcome
            </a>
          </div>

          {/* Spanish Mission */}
          <div className="md:col-span-2 lg:col-span-1">
            <h2 className="font-times text-2xl font-bold mb-4 text-teal">
              DECLARACION PARROQUIAL
            </h2>
            <p className="font-arial text-xl  leading-relaxed text-teal mb-4">
              San Juan Vianney es un Iglesia vibrante Católica Romana que llega
              a nuestra diversa comunidad, para que todos lleguen a conocer el
              mensaje de Jesucristo. Nuestro compromiso con nuestras tradiciones
              sacramentales y espirituales nos permite fortalecer nuestra
              relación con Dios. Le damos la bienvenida a todos a nuestra
              familia de fe para compartir sus talentos individuales.
            </p>
            <a
              href="/spanish"
              className="font-arial text-xl w-[200px] mx-auto sm:mx-0 flex justify-center px-4 py-2 bg-golden text-cream rounded hover:bg-golden/90 transition-colors"
            >
              ¡Bienvenido!
            </a>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <Suspense fallback={<Loading />}>
        <ContactSection contactData={contactData} />
      </Suspense>
    </div>
  );
}
