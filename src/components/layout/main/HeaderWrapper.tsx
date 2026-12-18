import Header from "./Header";

interface HeaderWrapperProps {
  bulletinUrl?: string;
}

export default function HeaderWrapper({ bulletinUrl }: HeaderWrapperProps) {
  return <Header bulletinUrl={bulletinUrl} />;
}
