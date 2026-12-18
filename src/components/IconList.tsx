import { FaChurch, FaBookOpen, FaDove } from "react-icons/fa";

interface IconItemProps {
  icon: React.ReactNode;
  text: string;
}

const IconItem = ({ icon, text }: IconItemProps) => (
  <li className="flex items-center hover:scale-105 transition-transform duration-200">
    <span className="text-gray-800 mr-2" aria-hidden="true">
      {icon}
    </span>
    <span className="chinese-body">{text}</span>
  </li>
);

const IconList = () => (
  <ul className="space-y-3">
    <IconItem
      icon={<FaChurch className="w-5 h-5" />}
      text="堂区动态"
      aria-label="堂区动态"
    />
    <IconItem
      icon={<FaBookOpen className="w-5 h-5" />}
      text="每日读经"
      aria-label="每日读经"
    />
    <IconItem
      icon={<FaDove className="w-5 h-5" />}
      text="灵修分享"
      aria-label="灵修分享"
    />
  </ul>
);

export default IconList;
