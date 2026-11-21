import { ImageIcon, MessageCircleQuestion, PenLine, ScrollText, TextCursorInput, type LucideIcon } from 'lucide-react'

export const HEADLINE = ['Every', 'file', 'is', 'one', 'donut', 'away.']

export const AI_TOOLS: { title: string; line: string; icon: LucideIcon }[] = [
  { title: 'Summarise', line: 'A long file in a few lines.', icon: ScrollText },
  { title: 'Ask this file', line: 'Questions, with follow-ups.', icon: MessageCircleQuestion },
  { title: 'Explain image', line: 'What is in this picture.', icon: ImageIcon },
  { title: 'Smart rename', line: 'Clear names, with a preview.', icon: PenLine },
  { title: 'Do it by typing', line: 'A sentence becomes a chain of presets.', icon: TextCursorInput },
]

export const FORMATS = [
  'PDF', 'DOCX', 'Markdown', 'EPUB', 'MP4', 'GIF', 'WebP', 'HEIC', 'SVG', 'WOFF2', 'Outlook MSG', 'HWP', 'CAD to SVG', 'GPX', 'Shapefile', 'GLB', 'STL', 'KEPUB', 'JSON', 'YAML', 'TOML', 'CSV', 'XLSX', 'Subtitles', 'Fonts', 'ICNS', 'OFD', 'JPEG XR',
]

export const FACTS: [string, string][] = [
  ['38', 'engines under one donut'],
  ['5', 'AI tools you connect yourself'],
  ['12', 'looks, plus a hue slider'],
  ['11', 'languages'],
]

export const NAV = [
  ['#donut', 'Donut'],
  ['#ai', 'AI'],
  ['#rename', 'Rename'],
  ['#formats', 'Formats'],
  ['#toolbars', 'Toolbars'],
  ['#themes', 'Themes'],
] as const
