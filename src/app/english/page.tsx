import Image from "next/image";
import { fetchContactInfo } from "@/lib/fetchContactInfo";
import { ContactSection } from "@/components/sections/ContactSection";
import { ParishGroups } from "@/components/sections/ParishGroups";
import { Suspense } from "react";
import Loading from "@/components/Loading";
import { HeroSection } from "@/components/sections/HeroSection";
import ClassicDivider from "@/components/layout/shared/ClassicDivider";
import { fetchCSVData } from "@/lib/fetchCSVData";
import { ScheduleItem } from "@/lib/fetchCSVData";

interface ContactInfo {
  // Define your contact info structure
}

interface OfficeHours {
  // Define your office hours structure
}

interface PageProps {
  // Add any props if needed
}

export default async function EnglishPage({}: PageProps) {
  const contactData = await fetchContactInfo();

  let scheduleData: ScheduleItem[];
  try {
    scheduleData = await fetchCSVData();
  } catch (error) {
    scheduleData = []; // 处理错误情况
  }

  return (
    <div className="min-h-screen bg-cream">
      <Suspense fallback={<Loading />}>
        <HeroSection altText="St. John Vianney Church Building" />
      </Suspense>

      <div className="container mx-auto px-4 py-8">
        {/* Mission Statement with Image */}
        <section className="mb-12 grid md:grid-cols-2 gap-8 items-center">
          <div className="relative w-full aspect-video md:order-1">
            <Image
              src="/images/3_Fotolia_194056127_L_Multi_Kircheng_WEB-v_1.webp"
              alt="Church Community"
              fill
              className="object-cover rounded"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="md:order-2">
            <h2 className="font-times text-2xl font-bold mb-4 text-teal">
              PARISH STATEMENT
            </h2>
            <p className="font-arial text-xl leading-relaxed text-teal">
              St. John Vianney is a vibrant Roman Catholic Church reaching out
              to our diverse community so that all will come to know the message
              of Jesus Christ. Our commitment to our Sacramental and spiritual
              traditions enables us to grow stronger in our relationship with
              God. We welcome all to our family of Faith to share their
              individual talents.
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
            />
          </div>
          <div className="md:order-2">
            <h2 className="font-times text-2xl font-bold mb-4 text-teal ">
              Mass Schedule
            </h2>
            <div className="font-arial text-xl text-teal space-y-4 ">
              {Object.entries(
                scheduleData
                  .filter((item) => item.type === "Mass")
                  .reduce<Record<string, ScheduleItem[]>>((acc, item) => {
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
            />
          </div>
          <div className="md:order-2">
            <h2 className="font-times text-2xl font-bold mb-4 text-teal ">
              Sacraments
            </h2>
            <div className="font-arial text-xl text-teal space-y-4 ">
              <p>Reconciliation Saturday 4:00 - 4:45 p.m.</p>
              <p>Also by appointment</p>
              <p>
                Weddings: Contact the pastor at least six months prior to the
                desired wedding date.
              </p>
              <p>Anointing of the Sick: Please call the Pastoral Office</p>
            </div>
          </div>
        </section>
        <ClassicDivider />
        {/* Parish Groups */}
        <ParishGroups />
        <ClassicDivider />

        {/* Contact Information */}
        <Suspense fallback={<Loading />}>
          <ContactSection contactData={contactData} />
        </Suspense>
      </div>
    </div>
  );
}
