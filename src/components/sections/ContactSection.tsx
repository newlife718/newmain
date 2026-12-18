"use client";

import Image from "next/image";

interface ContactData {
  contactInfo: {
    church_name: {
      english: string;
      chinese: string;
    };
    church_subtitle: {
      english: string;
      chinese: string;
    };
    address: {
      english: string;
    };
    phone: {
      english: string;
    };
    email: {
      english: string;
    };
  };
  officeHours: {
    weekday: {
      english: string;
      spanish: string;
      chinese: string;
      hours: string;
    };
    saturday: {
      english: string;
      spanish: string;
      chinese: string;
      hours: string;
    };
  };
}

export function ContactSection({
  contactData,
}: {
  contactData: ContactData | null;
}) {
  if (!contactData) {
    return (
      <div className="bg-mint py-8 md:py-12">
        <div className="container mx-auto px-4 md:px-8 lg:px-12">
          <div className="flex justify-center">
            <p className="text-teal font-arial">
              Loading contact information...
            </p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="bg-mint py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="flex flex-col lg:grid lg:grid-cols-3 lg:gap-8 lg:items-stretch lg:min-h-[600px]">
          {/* Church Image */}
          <div className="w-full h-[300px] md:h-[400px] lg:h-full relative mb-8 lg:mb-0 rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/images/IMG_7288-v.webp"
              alt="St. John Vianney Church Interior"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 30vw"
            />
          </div>

          {/* Contact Text */}
          <div className="text-left text-teal mb-8 lg:mb-0 lg:h-full">
            <h2 className="font-times text-2xl md:text-3xl font-bold mb-4">
              {contactData?.contactInfo.church_name.english}
              <span className="chinese-body block text-2xl md:text-3xl">
                {contactData?.contactInfo.church_name.chinese}
              </span>
              <span className="block text-xl md:text-2xl">
                {contactData?.contactInfo.church_subtitle.english}
              </span>
              <span className="chinese-body block text-xl md:text-2xl">
                {contactData?.contactInfo.church_subtitle.chinese}
              </span>
            </h2>
            <p className="font-arial text-lg md:text-xl mb-2">
              {contactData?.contactInfo.address.english}
            </p>
            <p className="font-arial text-lg md:text-xl mb-2">
              <span>
                Phone:{" "}
                <a
                  href={`tel:${contactData?.contactInfo.phone.english?.replace(
                    /\D/g,
                    ""
                  )}`}
                >
                  {contactData?.contactInfo.phone.english}
                </a>
              </span>
            </p>
            <p className="font-arial text-lg md:text-xl mb-2">
              Email:{" "}
              <span
                className="no-underline"
                style={{ WebkitTextDecorationLine: "none" }}
              >
                {contactData?.contactInfo.email.english}
              </span>
            </p>

            {/* Office Hours */}
            <div className="mt-6 md:mt-8">
              <h3 className="font-arial font-bold text-lg md:text-xl mb-2">
                Office Hours | Horario De Oficina |{" "}
                <br className="block md:hidden lg:block" />
                辦公時間：
              </h3>
              <p className="font-arial text-lg md:text-xl mb-1">
                {contactData?.officeHours.weekday.english} |{" "}
                {contactData?.officeHours.weekday.spanish} |{" "}
                <br className="block md:hidden lg:block" />
                {contactData?.officeHours.weekday.chinese}
                <span className="block">
                  {contactData?.officeHours.weekday.hours}
                </span>
              </p>
              <p className="font-arial text-lg md:text-xl">
                {contactData?.officeHours.saturday.english} |{" "}
                {contactData?.officeHours.saturday.spanish} |{" "}
                {contactData?.officeHours.saturday.chinese}
                <span className="block">
                  {contactData?.officeHours.saturday.hours}
                </span>
              </p>
            </div>
          </div>

          {/* Map Section */}
          <div className="w-full aspect-square lg:aspect-auto lg:h-full relative rounded-lg overflow-hidden shadow-lg">
            <div className="relative w-full h-full">
              <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
                <p className="text-teal font-arial">Loading Map...</p>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12087.271006074729!2d-73.827266!3d40.766033!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2601b75e5a043%3A0x3460e70976829063!2sSt%20John%20Vianney%20Roman%20Catholic%20Church!5e0!3m2!1sen!2sus!4v1736644121665!5m2!1sen!2sus"
                width="100%"
                height="100%"
                className="absolute inset-0"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Church Location Map"
                onLoad={(e) => {
                  const container = e.currentTarget.parentElement;
                  if (container) {
                    container.querySelector("div")?.remove();
                  }
                }}
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
