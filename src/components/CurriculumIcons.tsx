import React from 'react';
import {
  CodeXml,
  Palette,
  Braces,
  Terminal,
  TrendingUp,
  FileCode2,
  LayoutTemplate,
  ClipboardCheck,
  Accessibility,
  Paintbrush,
  Columns3,
  LayoutGrid,
  Wand2,
  Variable,
  MousePointerClick,
  Zap,
  Globe,
  TerminalSquare,
  Database,
  Boxes,
  Workflow,
  Filter,
  SearchCode,
  Megaphone,
  LineChart,
  Sprout,
  Compass,
  Rocket,
  Crown,
} from 'lucide-react';

interface TrackIconProps {
  trackIdOrSlug: string;
  selected?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const TRACK_VISUALS: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>;
    bgLight: string;
    bgDark: string;
    textLight: string;
    textDark: string;
    border: string;
  }
> = {
  track_html: {
    icon: CodeXml,
    bgLight: 'bg-orange-50',
    bgDark: 'dark:bg-orange-950/60',
    textLight: 'text-orange-600',
    textDark: 'dark:text-orange-400',
    border: 'border-orange-200 dark:border-orange-800/70',
  },
  html: {
    icon: CodeXml,
    bgLight: 'bg-orange-50',
    bgDark: 'dark:bg-orange-950/60',
    textLight: 'text-orange-600',
    textDark: 'dark:text-orange-400',
    border: 'border-orange-200 dark:border-orange-800/70',
  },
  track_css3: {
    icon: Palette,
    bgLight: 'bg-sky-50',
    bgDark: 'dark:bg-sky-950/60',
    textLight: 'text-sky-600',
    textDark: 'dark:text-sky-400',
    border: 'border-sky-200 dark:border-sky-800/70',
  },
  css3: {
    icon: Palette,
    bgLight: 'bg-sky-50',
    bgDark: 'dark:bg-sky-950/60',
    textLight: 'text-sky-600',
    textDark: 'dark:text-sky-400',
    border: 'border-sky-200 dark:border-sky-800/70',
  },
  track_javascript: {
    icon: Braces,
    bgLight: 'bg-amber-50',
    bgDark: 'dark:bg-amber-950/60',
    textLight: 'text-amber-600',
    textDark: 'dark:text-amber-400',
    border: 'border-amber-200 dark:border-amber-800/70',
  },
  javascript: {
    icon: Braces,
    bgLight: 'bg-amber-50',
    bgDark: 'dark:bg-amber-950/60',
    textLight: 'text-amber-600',
    textDark: 'dark:text-amber-400',
    border: 'border-amber-200 dark:border-amber-800/70',
  },
  track_python: {
    icon: Terminal,
    bgLight: 'bg-emerald-50',
    bgDark: 'dark:bg-emerald-950/60',
    textLight: 'text-emerald-600',
    textDark: 'dark:text-emerald-400',
    border: 'border-emerald-200 dark:border-emerald-800/70',
  },
  python: {
    icon: Terminal,
    bgLight: 'bg-emerald-50',
    bgDark: 'dark:bg-emerald-950/60',
    textLight: 'text-emerald-600',
    textDark: 'dark:text-emerald-400',
    border: 'border-emerald-200 dark:border-emerald-800/70',
  },
  track_digital_marketing: {
    icon: TrendingUp,
    bgLight: 'bg-violet-50',
    bgDark: 'dark:bg-violet-950/60',
    textLight: 'text-violet-600',
    textDark: 'dark:text-violet-400',
    border: 'border-violet-200 dark:border-violet-800/70',
  },
  'digital-marketing': {
    icon: TrendingUp,
    bgLight: 'bg-violet-50',
    bgDark: 'dark:bg-violet-950/60',
    textLight: 'text-violet-600',
    textDark: 'dark:text-violet-400',
    border: 'border-violet-200 dark:border-violet-800/70',
  },
};

export const TrackIcon: React.FC<TrackIconProps> = ({
  trackIdOrSlug,
  selected = false,
  size = 'md',
}) => {
  const visual = TRACK_VISUALS[trackIdOrSlug] || TRACK_VISUALS.track_html;
  const Icon = visual.icon;

  const boxSize =
    size === 'sm'
      ? 'w-7 h-7 rounded-lg'
      : size === 'lg'
      ? 'w-12 h-12 rounded-2xl'
      : 'w-9 h-9 rounded-xl';

  const iconSize =
    size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-6 h-6' : 'w-4.5 h-4.5';

  if (selected) {
    return (
      <span
        className={`inline-flex items-center justify-center shrink-0 ${boxSize} bg-white/15 text-[#FFD60A] border border-white/20`}
      >
        <Icon className={iconSize} />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${boxSize} border ${visual.bgLight} ${visual.bgDark} ${visual.textLight} ${visual.textDark} ${visual.border}`}
    >
      <Icon className={iconSize} />
    </span>
  );
};

const LEVEL_SPECIFIC_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  // HTML
  lvl_html_1: FileCode2,
  lvl_html_2: LayoutTemplate,
  lvl_html_3: ClipboardCheck,
  lvl_html_4: Accessibility,
  // CSS3
  lvl_css_1: Paintbrush,
  lvl_css_2: Columns3,
  lvl_css_3: LayoutGrid,
  lvl_css_4: Wand2,
  // JavaScript
  lvl_js_1: Variable,
  lvl_js_2: MousePointerClick,
  lvl_js_3: Zap,
  lvl_js_4: Globe,
  // Python
  lvl_py_1: TerminalSquare,
  lvl_py_2: Database,
  lvl_py_3: Boxes,
  lvl_py_4: Workflow,
  // Digital Marketing
  lvl_dm_1: Filter,
  lvl_dm_2: SearchCode,
  lvl_dm_3: Megaphone,
  lvl_dm_4: LineChart,
};

const TIER_VISUALS: Record<
  number,
  {
    icon: React.ComponentType<{ className?: string }>;
    bg: string;
    text: string;
    border: string;
  }
> = {
  1: {
    icon: Sprout,
    bg: 'bg-emerald-50 dark:bg-emerald-950/50',
    text: 'text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-200 dark:border-emerald-800/70',
  },
  2: {
    icon: Compass,
    bg: 'bg-sky-50 dark:bg-sky-950/50',
    text: 'text-sky-600 dark:text-sky-400',
    border: 'border-sky-200 dark:border-sky-800/70',
  },
  3: {
    icon: Rocket,
    bg: 'bg-indigo-50 dark:bg-indigo-950/50',
    text: 'text-indigo-600 dark:text-indigo-400',
    border: 'border-indigo-200 dark:border-indigo-800/70',
  },
  4: {
    icon: Crown,
    bg: 'bg-amber-50 dark:bg-amber-950/50',
    text: 'text-amber-600 dark:text-amber-400',
    border: 'border-amber-200 dark:border-amber-800/70',
  },
};

interface LevelIconProps {
  levelId: string;
  orderInTrack: number;
  size?: 'sm' | 'md' | 'lg';
}

export const LevelIcon: React.FC<LevelIconProps> = ({
  levelId,
  orderInTrack,
  size = 'md',
}) => {
  const tier = TIER_VISUALS[orderInTrack] || TIER_VISUALS[1];
  const SpecificIcon = LEVEL_SPECIFIC_ICONS[levelId] || tier.icon;

  const boxSize =
    size === 'sm'
      ? 'w-7 h-7 rounded-lg'
      : size === 'lg'
      ? 'w-12 h-12 rounded-2xl'
      : 'w-9 h-9 rounded-xl';

  const iconSize =
    size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-6 h-6' : 'w-4.5 h-4.5';

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${boxSize} border ${tier.bg} ${tier.text} ${tier.border}`}
    >
      <SpecificIcon className={iconSize} />
    </span>
  );
};

export const LevelTierBadgeIcon: React.FC<{ orderInTrack: number; className?: string }> = ({
  orderInTrack,
  className = 'w-3.5 h-3.5',
}) => {
  const tier = TIER_VISUALS[orderInTrack] || TIER_VISUALS[1];
  const TierIcon = tier.icon;
  return <TierIcon className={`${className} ${tier.text}`} />;
};
