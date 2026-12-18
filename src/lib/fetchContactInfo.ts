export interface ContactInfo {
  church_name: {
    english: string;
    spanish: string;
    chinese: string;
  };
  church_subtitle: {
    english: string;
    spanish: string;
    chinese: string;
  };
  address: {
    english: string;
    spanish: string;
    chinese: string;
  };
  phone: {
    english: string;
    spanish: string;
    chinese: string;
  };
  email: {
    english: string;
    spanish: string;
    chinese: string;
  };
}

export interface OfficeHours {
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
}

export async function fetchContactInfo() {
  const contactInfoUrl =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQUJ0x6aM6tV0cKhWyhrGhwcH6Gg4B8qpBmCGggtVqwmn2ybVEy0375EHU9QMWwffliDaaLfcRti-bX/pub?output=csv";
  const officeHoursUrl =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vRh3RwSJAejBGt9iUWnB2UIG4x94Omj5z_sRWG3UCkfMbOtFbtvvsTkuVQxvyZQBiRDAhmp7j2DPx3E/pub?output=csv";

  try {
    const [contactResponse, hoursResponse] = await Promise.all([
      fetch(contactInfoUrl, {
        next: { revalidate: 3600 }, // 1小时缓存
      }),
      fetch(officeHoursUrl, {
        next: { revalidate: 3600 }, // 1小时缓存
      }),
    ]);

    const contactText = await contactResponse.text();
    const hoursText = await hoursResponse.text();

    // Parse contact info
    const contactRows = contactText
      .trim()
      .split("\n")
      .slice(1) // Skip header row
      .filter((row) => row.trim() !== ""); // Remove empty rows

    const contactInfo: ContactInfo = {
      church_name: { english: "", spanish: "", chinese: "" },
      church_subtitle: { english: "", spanish: "", chinese: "" },
      address: { english: "", spanish: "", chinese: "" },
      phone: { english: "", spanish: "", chinese: "" },
      email: { english: "", spanish: "", chinese: "" },
    };

    contactRows.forEach((row) => {
      // Use regex to properly parse CSV with quoted fields
      const cells = row.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g) || [];
      const [key, english, spanish, chinese] = cells.map((cell) =>
        cell.trim().replace(/^["']|["']$/g, "")
      );

      if (key in contactInfo) {
        // Format phone numbers consistently
        const formattedEnglish =
          key === "phone"
            ? english
                .replace(/\D/g, "")
                .replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3")
            : english;

        contactInfo[key as keyof ContactInfo] = {
          english: formattedEnglish,
          spanish: spanish,
          chinese: chinese,
        };
      }
    });

    // Parse office hours
    const hoursRows = hoursText
      .trim()
      .split("\n")
      .slice(1) // Skip header row
      .filter((row) => row.trim() !== ""); // Remove empty rows

    const officeHours: OfficeHours = {
      weekday: { english: "", spanish: "", chinese: "", hours: "" },
      saturday: { english: "", spanish: "", chinese: "", hours: "" },
    };

    hoursRows.forEach((row) => {
      const [day, english, spanish, chinese, hours] = row
        .split(",")
        .map((cell) => cell.trim())
        .map((cell) => cell.replace(/^["']|["']$/g, "")); // Remove any quotes

      if (day === "weekday" || day === "saturday") {
        officeHours[day] = { english, spanish, chinese, hours };
      }
    });

    return { contactInfo, officeHours };
  } catch (error) {
    console.error("Error fetching contact information:", error);
    return null;
  }
}
