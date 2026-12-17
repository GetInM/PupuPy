export type CollapsibleKey = string;

export type CollapsibleMap = Record<CollapsibleKey, boolean>;

/**
 * Toggles a single collapsible section key while preserving sibling sections.
 */
export function toggleCollapsibleSection(
  state: CollapsibleMap,
  key: CollapsibleKey,
  defaultOpen = false
): CollapsibleMap {
  const current = key in state ? Boolean(state[key]) : defaultOpen;
  return {
    ...state,
    [key]: !current,
  };
}

/**
 * Explicitly sets a collapsible section open/closed state.
 */
export function setCollapsibleSection(
  state: CollapsibleMap,
  key: CollapsibleKey,
  isOpen: boolean
): CollapsibleMap {
  if (state[key] === isOpen) return state;
  return {
    ...state,
    [key]: isOpen,
  };
}

/**
 * Resolves whether a section is open, falling back to `defaultOpen` when untouched.
 */
export function isSectionExpanded(
  state: CollapsibleMap,
  key: CollapsibleKey,
  defaultOpen = false
): boolean {
  return key in state ? Boolean(state[key]) : defaultOpen;
}

/**
 * Builds a concise summary label for the collapsed Settings header
 * (e.g. "EN · Light · ETB").
 */
export function formatSettingsSummary(params: {
  localeShortLabel: string;
  themeLabel: string;
  currency: 'ETB' | 'USD';
}): string {
  return `${params.localeShortLabel} · ${params.themeLabel} · ${params.currency}`;
}
