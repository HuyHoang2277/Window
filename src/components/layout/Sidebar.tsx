import { SidebarItem } from "../common/SidebarItem";
import { Search } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaGithub,
} from "react-icons/fa";

const socials = [
  {
    icon: <FaFacebook size={20} />,
    label: "Facebook",
    href: "https://www.facebook.com/huyhoangisidiot/",
  },
  {
    icon: <FaInstagram size={20} />,
    label: "Instagram",
    href: "https://www.instagram.com/huy._.hoang._/",
  },
  {
    icon: <FaGithub size={20} />,
    label: "Github",
    href: "https://github.com/HuyHoang2277",
  },
  {
    icon: <FaTwitter size={20} />,
    label: "X (Twitter)",
    href: "https://twitter.com/...",
  },
];

export function Sidebar() {
  return (
    <div className="fixed left-6 top-1/2 flex -translate-y-1/2 flex-col gap-4 rounded-[2.5rem] bg-white/10 p-4 shadow-2xl ring-1 ring-black/30 backdrop-blur-xl  ">
      <SidebarItem
        icon={<Search size={22} />}
        label="Tìm kiếm"
      />

      {socials.map((item) => (
        <SidebarItem
          key={item.label}
          {...item}
        />
      ))}
    </div>
  );
}