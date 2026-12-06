import {
  Briefcase,
  Camera,
  CheckSquare,
  Code2,
  Cpu,
  Globe,
  Layers,
  Mail,
  Terminal,
  TrendingUp,
  User,
  Wallet,
} from 'lucide-react';
import type { FaviconKind } from '../data/portfolio';

export function ResultFavicon({ kind }: { kind: FaviconKind }) {
  const baseClass =
    'flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#DADCE0] bg-[#F8F9FA] text-[#202124]';

  switch (kind) {
    case 'shalom':
      return (
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#DADCE0] bg-[#FFFFFF] font-display text-xs font-bold"
        >
          <span className="text-[#4285F4]">S</span>
        </span>
      );
    case 'codequest':
      return (
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#4285F4]/25 bg-[#E8F0FE] text-[#1A73E8]"
        >
          <Code2 className="h-3.5 w-3.5" />
        </span>
      );
    case 'workly':
      return (
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#34A853]/25 bg-[#E6F4EA] text-[#137333]"
        >
          <CheckSquare className="h-3.5 w-3.5" />
        </span>
      );
    case 'camera':
      return (
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#FBBC05]/40 bg-[#FEF7E0] text-[#B06000]"
        >
          <Camera className="h-3.5 w-3.5" />
        </span>
      );
    case 'fiscal':
      return (
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#4285F4]/25 bg-[#E8F0FE] text-[#1A73E8]"
        >
          <TrendingUp className="h-3.5 w-3.5" />
        </span>
      );
    case 'github':
      return (
        <span aria-hidden="true" className={baseClass}>
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
          </svg>
        </span>
      );
    case 'linkedin':
      return (
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#4285F4]/30 bg-[#E8F0FE] font-display text-[11px] font-bold text-[#1A73E8]"
        >
          in
        </span>
      );
    case 'wuerld':
      return (
        <span aria-hidden="true" className={baseClass}>
          <Globe className="h-3.5 w-3.5 text-[#34A853]" />
        </span>
      );
    case 'aivora':
      return (
        <span aria-hidden="true" className={baseClass}>
          <Cpu className="h-3.5 w-3.5 text-[#4285F4]" />
        </span>
      );
    case 'yapo':
    case 'paylens':
      return (
        <span aria-hidden="true" className={baseClass}>
          <Wallet className="h-3.5 w-3.5 text-[#EA4335]" />
        </span>
      );
    case 'skills':
      return (
        <span aria-hidden="true" className={baseClass}>
          <Terminal className="h-3.5 w-3.5 text-[#4285F4]" />
        </span>
      );
    case 'experience':
      return (
        <span aria-hidden="true" className={baseClass}>
          <Briefcase className="h-3.5 w-3.5 text-[#34A853]" />
        </span>
      );
    case 'contact':
      return (
        <span aria-hidden="true" className={baseClass}>
          <Mail className="h-3.5 w-3.5 text-[#EA4335]" />
        </span>
      );
    default:
      return (
        <span aria-hidden="true" className={baseClass}>
          <User className="h-3.5 w-3.5" />
          <Layers className="hidden h-3.5 w-3.5" />
        </span>
      );
  }
}
