const LANGUAGE_TONES: Record<string, string> = {
  TypeScript: '#2563eb',
  JavaScript: '#f59e0b',
  Python: '#16a34a',
  Go: '#0891b2',
  Rust: '#ea580c',
  Java: '#0f766e',
  Kotlin: '#7c3aed',
  Swift: '#ec4899',
  HTML: '#dc2626',
  CSS: '#2563eb',
  YAML: '#64748b',
  Shell: '#475569',
  Ruby: '#be123c',
  'C++': '#1d4ed8',
  'C#': '#9333ea',
};

export function getLanguageTone(language: string): string {
  return LANGUAGE_TONES[language] ?? '#475569';
}
