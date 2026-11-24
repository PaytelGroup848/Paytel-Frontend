import {
  KeyRound,
  Timer,
  FolderSync,
  ExternalLink,
  TicketCheck,
  Monitor,
  Zap,
  PanelsTopLeft,
  AppWindow,
  ArrowRight,
  Globe,
  AppWindowMac,
  Laptop,
} from "lucide-react";

export const productivityFeatures = [
  {
    icon: KeyRound,
    title: "Alternative web sign-in",
    body: "Offer a simpler sign-in option, such as a PIN or email-based credential, when configured for your environment.",
  },
  {
    icon: Timer,
    title: "Preloaded sessions",
    body: "Prepare user sessions ahead of expected sign-in times to help reduce the wait before work begins.",
  },
  {
    icon: FolderSync,
    title: "File transfer and clipboard",
    body: "Move files and copy or paste content between a remote session and a local device.",
  },
  {
    icon: ExternalLink,
    title: "Open files on the device",
    body: "Route selected documents or web links to compatible local applications and browsers.",
  },
  {
    icon: TicketCheck,
    title: "License management",
    body: "Review activations and manage license changes as your organization and requirements grow.",
  },
];

export const connectionExperienceItems = [
  {
    icon: Monitor,
    title: "RDP · Full desktop",
    body: "A familiar full desktop through a remote desktop client.",
    tone: "from-sky-100 to-blue-50",
  },
  {
    icon: Zap,
    title: "RDP · One-click connection",
    body: "A quick route back to a complete remote workspace.",
    tone: "from-violet-100 to-indigo-50",
  },
  {
    icon: PanelsTopLeft,
    title: "RemoteApp · Floating panel",
    body: "Launch assigned apps from a compact desktop panel.",
    tone: "from-orange-100 to-amber-50",
  },
  {
    icon: AppWindow,
    title: "RemoteApp · App panel",
    body: "Open remote applications from a dedicated launcher.",
    tone: "from-emerald-100 to-teal-50",
  },
  {
    icon: ArrowRight,
    title: "RemoteApp · Direct launch",
    body: "Start a selected application as the session begins.",
    tone: "from-blue-100 to-cyan-50",
  },
  {
    icon: Globe,
    title: "HTML5 · Full desktop",
    body: "Access a complete workspace through the browser.",
    tone: "from-indigo-100 to-violet-50",
  },
  {
    icon: AppWindowMac,
    title: "HTML5 · Single application",
    body: "Launch an individual remote app from the web portal.",
    tone: "from-rose-100 to-pink-50",
  },
  {
    icon: Laptop,
    title: "HTML5 · Web app",
    body: "Use a desktop-like browser experience on supported devices.",
    tone: "from-cyan-100 to-sky-50",
  },
  {
    icon: PanelsTopLeft,
    title: "HTML5 · Web portal",
    body: "Keep browser-launched applications in separate tabs.",
    tone: "from-amber-100 to-yellow-50",
  },
];
