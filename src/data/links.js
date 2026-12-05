import {
  FaCode,
  FaGithub,
  FaInstagram,
  FaSnapchatGhost,
  FaThermometerHalf,
} from "react-icons/fa";

// Keep every link label, destination, and icon together for easy editing.
const links = [
  {
    id: "temperature-converter",
    label: "Temperature Converter",
    href: "#",
    Icon: FaThermometerHalf,
  },
  {
    id: "even-numbers-api",
    label: "Even Numbers API",
    href: "#",
    Icon: FaCode,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com",
    Icon: FaInstagram,
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com",
    Icon: FaGithub,
  },
  {
    id: "snapchat",
    label: "Snapchat",
    href: "https://snapchat.com",
    Icon: FaSnapchatGhost,
  },
];

export default links;
