import { fetchContactInfo } from "@/lib/fetchContactInfo";
import RootLayout from "./layout";

export default async function WithContactDataLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const contactData = await fetchContactInfo();

  return (
    <RootLayout>
      {children}
    </RootLayout>
  );
}