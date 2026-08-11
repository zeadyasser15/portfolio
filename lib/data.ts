export const profile = {
  name: "Zeyad Yasser",
  fullName: "Zeyad Yasser Mahmoud",
  nameAr: "زياد ياسر",
  role: "Cybersecurity & Red Teaming Specialist",
  location: "Cairo, Egypt",
  university: "The Egyptian E-Learning University (EELU)",
  degree: "B.Sc. Computers & Information Technology · 2022 – 2027",
  email: "zeadyasser15@gmail.com",
  phone: "+20 100 805 5206",
  linkedin: "https://linkedin.com/in/zeadyasser15",
  github: "https://github.com/zeadyasser15",
  photo: "/images/zeyad-optimized.jpg",
  clearanceId: "",
  summary:
    "Cybersecurity student specializing in Red Teaming and offensive security. I run penetration tests, vulnerability assessments, and adversary-emulation labs on Kali Linux, then back the findings with a solid Cisco networking foundation and Python automation. FortiGate NSE4 certified. Currently building AKZ — management systems for clinics, hotels, cafés, and restaurants.",
  taglineAr: "ثغرة واحدة كفيلة بانهيار كامل — الهاكرز مش بيبعتوا إنذار.",
};

export const scanLines = [
  "$ nmap -sV -T4 zeyad.sec",
  "Starting scan on target: CAREER",
  "PORT     STATE  SERVICE",
  "22/tcp   open   pentest.core",
  "443/tcp  open   fortigate.nse4",
  "8080/tcp open   redteam.labs",
  "3306/tcp open   akz.systems",
  "> identity resolved:",
];

export const stats = [
  { value: "NSE4", label: "FortiGate Certified" },
  { value: "10+", label: "Security Certifications" },
  { value: "3", label: "Years Building AKZ" },
  { value: "2027", label: "B.Sc. Expected" },
];

export type SkillGroup = {
  id: string;
  title: string;
  note: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "offsec",
    title: "Offensive Security & Red Teaming",
    note: "primary discipline",
    items: [
      "Penetration Testing",
      "Network Exploitation",
      "Threat Simulation",
      "Adversary Emulation",
      "Vulnerability Assessment",
    ],
  },
  {
    id: "tools",
    title: "Security & Testing Tools",
    note: "daily toolkit",
    items: ["Kali Linux", "Metasploit", "OWASP ZAP", "Wireshark", "Nmap", "Tenable Nessus"],
  },
  {
    id: "network",
    title: "Networking & Infrastructure",
    note: "Cisco / FortiGate",
    items: [
      "Cisco IOS",
      "FortiGate Administration",
      "VLANs & Trunking",
      "OSPF Routing",
      "Extended ACLs",
      "Port Security",
    ],
  },
  {
    id: "dev",
    title: "Programming & Scripting",
    note: "build & automate",
    items: ["Python", "Java", "JavaScript", "Bash"],
  },
  {
    id: "os",
    title: "Operating Systems",
    note: "environments",
    items: ["Kali Linux", "Ubuntu", "Windows Server / Enterprise"],
  },
];

export type Project = {
  id: string;
  title: string;
  period: string;
  tag: string;
  description: string;
  bullets: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    id: "akz-clinic",
    title: "AKZ Clinic Management System",
    period: "AKZ Team · Ongoing",
    tag: "Product",
    description:
      "Full management system for clinics — patient records, smart prescriptions, and role-based access — built as part of AKZ's suite of business systems for hotels, cafés, clinics, and restaurants.",
    bullets: [
      "Designed EMR workflow with role-based access control and financial reporting",
      "Built interactive HTML/CSS/JS UI mockup with full Arabic RTL layout",
      "Translated Figma design specs into a working front-end prototype",
    ],
    stack: ["JavaScript", "RTL / Arabic UI", "Figma", "System Design"],
  },
  {
    id: "enterprise-lab",
    title: "Enterprise Network Infrastructure & Security Lab",
    period: "Cisco Packet Tracer",
    tag: "Networking",
    description:
      "Multi-site enterprise network from the ground up: routing, VLAN segmentation, and hardened remote access across a simulated corporate topology.",
    bullets: [
      "Multi-router architecture with VLANs, 802.1Q trunking, and Router-on-a-Stick",
      "OSPF Area 0 dynamic routing integrated with automated DHCP distribution",
      "Extended ACLs isolating critical server zones + SSH (RSA) hardened management access",
    ],
    stack: ["Cisco IOS", "OSPF", "VLANs", "ACLs", "SSH/RSA"],
  },
  {
    id: "redteam-labs",
    title: "Cybersecurity & Red Teaming Labs",
    period: "Kali Linux",
    tag: "Offensive Security",
    description:
      "Personal lab environment for running offensive security simulations and network exploitation exercises, paired with Python/Bash tooling to speed up recon.",
    bullets: [
      "Executed exploitation and adversary emulation labs with Metasploit and OWASP ZAP",
      "Audited Cisco devices for Port Security, network isolation, and virtual interface hygiene",
      "Wrote Python/Bash automation scripts to streamline scanning workflows",
    ],
    stack: ["Kali Linux", "Metasploit", "OWASP ZAP", "Python", "Bash"],
  },
];

export type Certification = {
  name: string;
  authority: string;
  date: string;
  score?: string;
  image: string;
};

export const certifications: Certification[] = [
  {
    name: "FortiGate Administration 7.4",
    authority: "NTI · ITIDA",
    date: "Jul 2025",
    score: "90.5%",
    image: "/images/certs/fortinet-nti.jpg",
  },
  {
    name: "DEPI – Fortinet Cybersecurity Engineer",
    authority: "Digital Egypt Pioneers",
    date: "Jun – Dec 2025",
    image: "/images/certs/depi-fortinet.jpg",
  },
  {
    name: "CCNA: Switching, Routing & Wireless Essentials",
    authority: "Cisco Networking Academy",
    date: "Oct 2025",
    image: "/images/certs/ccna-switching.jpg",
  },
  {
    name: "CCNA: Introduction to Networks",
    authority: "Cisco Networking Academy (DEPI)",
    date: "Aug 2025",
    image: "/images/certs/depi-ccna-intro.jpg",
  },
  {
    name: "CCNA: Introduction to Networks",
    authority: "Cisco Networking Academy",
    date: "May 2025",
    image: "/images/certs/ccna-intro.jpg",
  },
  {
    name: "Introduction to Cybersecurity",
    authority: "Cisco Networking Academy",
    date: "Feb 2025",
    image: "/images/certs/intro-cybersecurity.jpg",
  },
  {
    name: "Red Hat System Administration I",
    authority: "Mahara-Tech",
    date: "May 2026",
    image: "/images/certs/redhat.jpg",
  },
  {
    name: "Ethical Hacking",
    authority: "Mahara-Tech",
    date: "Apr 2026",
    image: "/images/certs/ethical-hacking.jpg",
  },
  {
    name: "Python Programming Basics",
    authority: "Mahara-Tech",
    date: "Apr 2026",
    image: "/images/certs/python-basics.jpg",
  },
  {
    name: "Introduction to Network Security",
    authority: "Mahara-Tech",
    date: "Sep 2025",
    image: "/images/certs/network-security.jpg",
  },
  {
    name: "Computer Network Fundamentals",
    authority: "Mahara-Tech",
    date: "Sep 2024",
    image: "/images/certs/network-fundamentals.jpg",
  },
];

export const socials = {
  email: profile.email,
  linkedin: profile.linkedin,
  github: profile.github,
};
