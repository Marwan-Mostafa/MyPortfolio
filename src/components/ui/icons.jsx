import Icon from './Icon.jsx'

export const ExternalIcon = () => (
  <Icon size={18} move={{ x: '3px', y: '-3px' }}>
    <path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
  </Icon>
)

export const DownloadIcon = () => (
  <Icon size={18} move={{ y: '3px' }}>
    <path d="M12 4v11m-5-5 5 5 5-5M5 20h14" />
  </Icon>
)

export const ArrowUpIcon = () => (
  <Icon size={18} move={{ y: '-4px' }}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </Icon>
)

export const MailIcon = () => (
  <Icon move={{ y: '-2px', turn: '-6deg' }}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </Icon>
)

export const SearchIcon = () => (
  <Icon move={{ grow: 0.14 }}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </Icon>
)

export const GlobeIcon = () => (
  <Icon move={{ turn: '18deg' }}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.8 2.6 4 5.6 4 9s-1.2 6.4-4 9c-2.8-2.6-4-5.6-4-9s1.2-6.4 4-9Z" />
  </Icon>
)

export const MoonIcon = () => (
  <Icon move={{ turn: '-24deg' }}>
    <path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10Z" />
  </Icon>
)

export const SunIcon = () => (
  <Icon move={{ turn: '60deg' }}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
  </Icon>
)

export const MenuIcon = () => (
  <Icon size={22}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
)

export const CloseIcon = () => (
  <Icon size={22} move={{ turn: '90deg' }}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Icon>
)

// One icon for each skill group, named in src/data/skills.js.
export const LayoutIcon = () => (
  <Icon size={22}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 9h18M9 9v11" />
  </Icon>
)

export const BracesIcon = () => (
  <Icon size={22}>
    <path d="M8 4C5 4 6 8 6 10s-2 2-2 2 2 0 2 2-1 6 2 6M16 4c3 0 2 4 2 6s2 2 2 2-2 0-2 2 1 6-2 6" />
  </Icon>
)

export const ReactIcon = () => (
  <Icon size={22}>
    <circle cx="12" cy="12" r="1.25" />
    <ellipse cx="12" cy="12" rx="10" ry="4" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
  </Icon>
)

export const ServerIcon = () => (
  <Icon size={22}>
    <rect x="3" y="4" width="18" height="7" rx="2" />
    <rect x="3" y="13" width="18" height="7" rx="2" />
    <path d="M7 7.5h.01M7 16.5h.01" />
  </Icon>
)

export const CheckIcon = () => (
  <Icon size={22}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="m8 12 3 3 5-6" />
  </Icon>
)

export const BranchIcon = () => (
  <Icon size={22}>
    <circle cx="6" cy="5" r="2.5" />
    <circle cx="6" cy="19" r="2.5" />
    <circle cx="18" cy="8" r="2.5" />
    <path d="M6 7.5v9M18 10.5c0 4-6 3-11 6.5" />
  </Icon>
)
