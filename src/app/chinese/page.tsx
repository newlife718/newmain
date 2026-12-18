import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { fetchContactInfo } from "@/lib/fetchContactInfo";
import ChineseParishGroups from "@/components/sections/ChineseParishGroups";
import Loading from "@/components/Loading";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import ClassicDivider from "@/components/layout/shared/ClassicDivider";
import { fetchChineseCSVData, ScheduleItem } from "@/lib/fetchChineseCSVData";

interface ContactInfo {
  // ... existing contact info interface ...
}

interface OfficeHours {
  // ... existing office hours interface ...
}

interface PageProps {
  // Add any props if needed
}

// Change the component to be async
export default async function ChinesePage({}: PageProps) {
  const contactData = {
    contactInfo: {
      // ... your contact info data
    },
    officeHours: {
      // ... your office hours data
    },
  };

  let scheduleData: ScheduleItem[] = [];
  try {
    scheduleData = await fetchChineseCSVData();
  } catch (error) {
    console.error("Failed to fetch schedule data:", error);
  }

  return (
    <div className="min-h-screen bg-cream">
      <Suspense fallback={<Loading />}>
        <HeroSection altText="St. John Vianney Church Building" />
      </Suspense>

      <div className="container mx-auto px-4 py-8">
        <h1 className="chinese-h1 text-3xl mb-6 text-teal text-center">
          聖耀翰維雅內堂
        </h1>
        <ClassicDivider />
        {/* New Life Link Section */}
        <div className="container mx-auto px-4 py-8">
          <div className="border-teal border-2 rounded-lg p-8 md:p-6 md:max-w-xl md:mx-auto shadow-lg">
            <Link
              href="https://newlife.stjvcflushing.org/"
              className="block group hover:scale-105 transition-transform duration-300"
            >
              <div className="flex flex-col items-center space-y-6">
                <div className="relative w-full max-w-lg md:max-w-md aspect-video">
                  <Image
                    src="/images/IMG_7668.GIF"
                    alt="New Life Book Animation"
                    fill
                    className="object-cover rounded group-hover:opacity-80 transition-opacity"
                    sizes="(max-width: 768px) 100vw, 448px"
                  />
                </div>
                <p className="chinese-body text-teal text-2xl md:text-xl font-semibold">
                  點擊查看新生命季刊
                </p>
              </div>
            </Link>
          </div>
        </div>
        <ClassicDivider />
        {/* Mission Statement with Image */}
        <section className="mb-12 grid md:grid-cols-2 gap-8 items-center">
          <div className="relative w-full aspect-video md:order-1">
            <Image
              src="/images/eolcare_report_explores_catholic_perspectives_on_end_of_life_care_16x9-v.webp"
              alt="Catholic Church Mission"
              fill
              className="object-cover rounded"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="md:order-2">
            <h2 className="chinese-h1  mb-4 text-teal">堂區使命宣告</h2>
            <p className="chinese-body  leading-relaxed text-teal">
              我們是一個充滿活力的天主教堂，努力向社區提供不同的服務，以便將來有更多的人認識耶穌基督的福音。
              聖事和傳統靈修的熱忱是增強我們與天主關係的主要途徑。歡迎所有的人加入我們信仰的團體並分享你們各自的天賦。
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
            <h2 className="chinese-h1  mb-4 text-teal ">彌撒時間</h2>
            <div className="chinese-body  text-teal space-y-2 ">
              {Object.entries(
                scheduleData
                  .filter((item) => item.type === "Mass")
                  .reduce<Record<string, typeof scheduleData>>((acc, item) => {
                    if (!acc[item.day]) {
                      acc[item.day] = [];
                    }
                    acc[item.day].push(item);
                    return acc;
                  }, {}),
              ).map(([day, items]) => (
                <p key={day}>
                  <span className="font-bold">{day}：</span>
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
            <h2 className="chinese-h1  mb-4 text-teal ">聖事</h2>
            <div className="chinese-body  text-teal space-y-2 ">
              {scheduleData
                .filter((item) => item.type !== "Mass")
                .map((item, index) => (
                  <p key={index}>{item.notes}</p>
                ))}
            </div>
          </div>
        </section>
        <ClassicDivider />
        {/* Parish Groups */}
        <section className="mb-12">
          <div className="relative w-full aspect-video mb-8 md:hidden">
            <Image
              src="/images/3_Fotolia_194056127_L_Multi_Kircheng_WEB-v_1.webp"
              alt="Parish Community"
              fill
              className="object-cover rounded"
              sizes="100vw"
            />
          </div>

          <ChineseParishGroups />
        </section>
        <ClassicDivider />
        {/* Contact Information */}
        <Suspense fallback={<Loading />}>
          <ContactSection contactData={await fetchContactInfo()} />
        </Suspense>
      </div>
    </div>
  );
}
