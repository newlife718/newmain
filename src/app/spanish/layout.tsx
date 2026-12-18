import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Iglesia Católica ST. JOHN VIANNEY | Flushing NYC",
  description:
    "San Juan Vianney es un Iglesia vibrante Católica Romana que llega a nuestra diversa comunidad, para que todos lleguen a conocer el mensaje de Jesucristo. Nuestro compromiso con nuestras tradiciones sacramentales y espirituales nos permite fortalecer nuestra relación con Dios. Le damos la bienvenida a todos a nuestra familia de fe para compartir sus talentos individuales.",
  keywords:
    "ST. JOHN VIANNEY Roman Catholic Church, Flushing NYC, Iglesia Católica, 聖耀漢維雅內堂, 法拉盛纽约",
};

export default function SpanishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
