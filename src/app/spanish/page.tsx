import Image from "next/image";
import { fetchContactInfo } from "@/lib/fetchContactInfo";
import { Suspense } from "react";
import Loading from "@/components/Loading";
import { ContactSection } from "@/components/sections/ContactSection";
import { SpanishGroups } from "@/components/sections/SpanishGroups";
import { HeroSection } from "@/components/sections/HeroSection";
import ClassicDivider from "@/components/layout/shared/ClassicDivider";

import { ScheduleItem } from "@/lib/fetchCSVData";
import { fetchSpanishCSVData } from "@/lib/fetchSpanishCSVData";

export default async function Page() {
  const contactData = await fetchContactInfo();

  let scheduleData: ScheduleItem[] = [];
  try {
    scheduleData = await fetchSpanishCSVData();
  } catch (error) {
    console.error("Failed to fetch schedule data:", error);
  }

  return (
    <div className="min-h-screen bg-cream">
      <Suspense fallback={<Loading />}>
        <HeroSection altText="St. John Vianney Church Building" />
      </Suspense>

      <div className="container mx-auto px-4 py-8 ">
        {/* Mission Statement with Image */}
        <section className="mb-12 grid md:grid-cols-2 gap-8 items-center">
          <div className="relative w-full aspect-video md:order-1">
            <Image
              src="/images/3_Fotolia_194056127_L_Multi_Kircheng_WEB-v_1.webp"
              alt="Church Community"
              fill
              className="object-cover rounded"
              sizes="(max-width: 768px) 100vw, 50vw"
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wcAAgAB/1h8JAAAAABJRU5ErkJggg=="
            />
          </div>
          <div className="md:order-2">
            <h2 className="font-times text-2xl font-bold mb-4 text-teal">
              DECLARACION PARROQUIAL
            </h2>
            <p className="font-arial text-xl leading-relaxed text-teal">
              San Juan Vianney es un Iglesia vibrante Católica Romana que llega
              a nuestra diversa comunidad, para que todos lleguen a conocer el
              mensaje de Jesucristo. Nuestro compromiso con nuestras tradiciones
              sacramentales y espirituales nos permite fortalecer nuestra
              relación con Dios. Le damos la bienvenida a todos a nuestra
              familia de fe para compartir sus talentos individuales.
            </p>
          </div>
        </section>
        <ClassicDivider />
        {/* Mass Schedule with Image */}
        <section className="mb-12 grid md:grid-cols-2 gap-8 items-center">
          <div className="relative w-full aspect-video md:order-1">
            <Image
              src="/images/60643-catholic-priest-communion-thinkstockphotos-88.1200w.tn.webp"
              alt="Catholic Mass"
              fill
              className="object-cover rounded"
              sizes="(max-width: 768px) 100vw, 50vw"
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wcAAgAB/1h8JAAAAABJRU5ErkJggg=="
            />
          </div>
          <div className="md:order-2">
            <h2 className="font-times text-2xl font-bold mb-4 text-teal ">
              Horario de Misas
            </h2>
            <div className="font-arial text-xl text-teal space-y-4 ">
              {Object.entries(
                scheduleData
                  .filter(
                    (item) =>
                      item.type === "Mass" && item.language === "Spanish"
                  )
                  .reduce<Record<string, typeof scheduleData>>((acc, item) => {
                    if (!acc[item.day]) {
                      acc[item.day] = [];
                    }
                    acc[item.day].push(item);
                    return acc;
                  }, {})
              ).map(([day, items]) => (
                <p key={day}>
                  <span className="font-bold">{day}:</span>
                  <br />
                  {items.map((item, i) => (
                    <span key={i}>
                      {item.time} {item.language && `(${item.language})`}
                      {i < items.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              ))}
            </div>
          </div>
        </section>
        <ClassicDivider />
        {/* Sacraments with Image */}
        <section className="mb-12 grid md:grid-cols-2 gap-8 items-center">
          <div className="relative w-full aspect-video md:order-1">
            <Image
              src="/images/Jesus-on-Cross-lg.webp"
              alt="Jesus on Cross"
              fill
              className="object-cover rounded"
              sizes="(max-width: 768px) 100vw, 50vw"
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wcAAgAB/1h8JAAAAABJRU5ErkJggg=="
            />
          </div>
          <div className="md:order-2">
            <h2 className="font-times text-2xl font-bold mb-4 text-teal ">
              Sacramentos
            </h2>
            <div className="font-arial text-xl text-teal space-y-4 ">
              <p>
                <span className="font-semibold text-lg">RECONCILICACIÓN</span>
                <br />
                Sábado 4:00 - 4:45 p.m. Con cita previa
              </p>
              <p>
                <span className="font-semibold text-lg">BAUTISMOS</span>
                <br />
                Llame a la oficina pastoral para informacion, o para hacer una
                cita con un sacerdote.
              </p>
              <p>
                <span className="font-semibold text-lg">MATRIMONIOS</span>
                <br />
                Contactarse con el pastor por lo menos seis meses con
                anticipación.
              </p>
              <p>
                <span className="font-semibold text-lg">
                  UNCION DE LOS ENFERMOS
                </span>
                <br />
                Por favor llamar la oficina pastoral.
              </p>
            </div>
          </div>
        </section>
        <ClassicDivider />
        {/* Parish Groups */}
        <SpanishGroups />
        <ClassicDivider />
        {/* Contact Information */}
        <Suspense fallback={<Loading />}>
          <ContactSection contactData={contactData} />
        </Suspense>
      </div>
    </div>
  );
}
