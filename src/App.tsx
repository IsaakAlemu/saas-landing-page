import { useEffect, useRef, useState } from 'react'

interface NavLink {
  label: string
  href?: string
  active?: boolean
}

interface StatCard {
  label: string
  change: string
  positive: boolean
  value: string
  iconBg: string
  icon: React.ReactNode
}

interface FeatureItem {
  title: string
  description: string
  icon: React.ReactNode
}

interface FileRow {
  name: string
  type: string
  size: string
  checked?: boolean
  faded?: boolean
  iconBg: string
  icon: React.ReactNode
}

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home', active: true },
  { label: 'Features', href: '#features' },
  { label: 'Blog', href: '#blog' },
]

const STAT_CARDS: StatCard[] = [
  {
    label: 'Total Revenue',
    change: '+15%',
    positive: true,
    value: '$59,158',
    iconBg: 'bg-[#2B4CFF]',
    icon: (
      <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    label: 'Subscribers',
    change: '+11%',
    positive: true,
    value: '2,984',
    iconBg: 'bg-[#7214FF]',
    icon: (
      <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <line x1="9" y1="8" x2="15" y2="8" />
        <line x1="9" y1="12" x2="15" y2="12" />
        <line x1="9" y1="16" x2="12" y2="16" />
      </svg>
    ),
  },
  {
    label: 'Conversations',
    change: '-5%',
    positive: false,
    value: '698',
    iconBg: 'bg-[#22D3EE]',
    icon: (
      <svg className="h-4 w-4 text-[#060B27]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm3 12.59L13.59 16 12 14.41 10.41 16 9 14.59 10.59 13 9 11.41 10.41 10 12 11.59 13.59 10 15 11.41 13.41 13 15 14.59z" />
      </svg>
    ),
  },
  {
    label: 'Popup sales',
    change: '+15%',
    positive: true,
    value: '$658',
    iconBg: 'bg-[#EC4899]',
    icon: (
      <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="8" y1="18" x2="8" y2="10" />
        <line x1="12" y1="18" x2="12" y2="6" />
        <line x1="16" y1="18" x2="16" y2="13" />
      </svg>
    ),
  },
]

const FEATURES: FeatureItem[] = [
  {
    title: 'User information',
    description:
      'Keep detailed contact profiles, activity timelines, and technical notes organized so every teammate stays aligned.',
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="10.5" cy="14" r="3.5" fill="#9333EA" />
        <path d="M4.5 25.5c0-3.2 2.6-5.5 6-5.5s6 2.3 6 5.5" fill="#9333EA" />
        <circle cx="25.5" cy="14" r="3.5" fill="#9333EA" />
        <path d="M19.5 25.5c0-3.2 2.6-5.5 6-5.5s6 2.3 6 5.5" fill="#9333EA" />
        <circle cx="18" cy="12" r="4.2" fill="#FFFFFF" />
        <path d="M10.5 26.5c0-3.8 3.3-6.5 7.5-6.5s7.5 2.7 7.5 6.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    title: 'Deal tracking',
    description:
      'Monitor every opportunity from initial demo to signed contract with clear stage owners and automated reminders.',
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M18 6v4M13 8l2 3M23 8l-2 3" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M7 16l5-3 5 3 4-3 8 4-3 7-5 3-4-2-4 2-6-4z"
          fill="#FFFFFF"
        />
        <path d="M13 21l3 2M16 23l3 2" stroke="#0B102B" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Pipeline management',
    description:
      'Visualize active deals across custom engineering workflows and spot bottlenecks before they slow down your quarter.',
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M11 11h11a4 4 0 0 1 0 8h-8a4 4 0 0 0 0 8h11"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <rect x="6" y="8" width="6" height="6" rx="1.5" fill="#FFFFFF" />
        <rect x="24" y="6" width="5" height="5" rx="1" fill="#38BDF8" />
        <rect x="7" y="24" width="5" height="5" rx="1" fill="#38BDF8" />
      </svg>
    ),
  },
  {
    title: 'Reporting dashboard',
    description:
      'Generate real-time conversion metrics, revenue forecasts, and team velocity reports without exporting spreadsheets.',
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="11" y="9" width="16" height="20" rx="2.5" fill="#34D399" />
        <rect x="8" y="6" width="16" height="20" rx="2.5" fill="#FFFFFF" />
        <line x1="12" y1="12" x2="20" y2="12" stroke="#0B102B" strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="16" x2="20" y2="16" stroke="#0B102B" strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="20" x2="17" y2="20" stroke="#0B102B" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Meeting scheduling',
    description:
      'Share instant booking links synced with team calendars so prospects pick times that work without back-and-forth.',
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="6" y="7" width="9" height="7" rx="2" fill="#FBBF24" />
        <rect x="21" y="7" width="9" height="7" rx="2" fill="#FBBF24" />
        <circle cx="11" cy="20" r="2.6" fill="#FFFFFF" />
        <circle cx="25" cy="20" r="2.6" fill="#FFFFFF" />
        <circle cx="18" cy="18" r="3.2" fill="#FFFFFF" />
        <path d="M6.5 29c0-2.5 2-4.2 4.5-4.2s4.5 1.7 4.5 4.2" fill="#FFFFFF" />
        <path d="M20.5 29c0-2.5 2-4.2 4.5-4.2s4.5 1.7 4.5 4.2" fill="#FFFFFF" />
        <path d="M12.5 29c0-3 2.4-5 5.5-5s5.5 2 5.5 5" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    title: 'Email tracking',
    description:
      'Know the moment prospects open proposals or click key links, and follow up right when your message is top of mind.',
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="6" y="8" width="24" height="17" rx="4" fill="#FFFFFF" />
        <path d="M9 11l9 6.5L27 11" stroke="#0B102B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="24" r="6" fill="#3B82F6" />
        <path d="M9.5 24h5" stroke="#0B102B" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
]

const FILE_ROWS: FileRow[] = [
  {
    name: 'Q1 overview',
    type: 'Files',
    size: '10.5 GB',
    iconBg: 'bg-[#7214FF]/25 text-[#A855F7]',
    icon: (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
      </svg>
    ),
  },
  {
    name: 'Team review',
    type: 'Docx',
    size: '5.5 GB',
    checked: true,
    iconBg: 'bg-[#2563EB]/25 text-[#38BDF8]',
    icon: (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 9H8v-2h5v2zm3 4H8v-2h8v2z" />
      </svg>
    ),
  },
  {
    name: 'Fetch table.py',
    type: 'Code',
    size: '7.5 GB',
    iconBg: 'bg-[#4F46E5]/25 text-[#818CF8]',
    icon: (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    name: 'Cap table.xls',
    type: 'XLS',
    size: '2.5 GB',
    faded: true,
    iconBg: 'bg-[#EC4899]/20 text-[#F472B6]',
    icon: (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 4h18l-7 8.5V19l-4 2v-8.5L3 4z" />
      </svg>
    ),
  },
]

interface TestimonialItem {
  name: string
  role: string
  initials: string
  avatarBg: string
  glowClass: string
  quote: string
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Morgan Reid',
    role: 'Engineering Lead',
    initials: 'MR',
    avatarBg: 'bg-[#38BDF8]/20 text-[#38BDF8]',
    glowClass: 'from-[#7214FF]/30 via-[#0F1736] to-[#14B8A6]/25',
    quote:
      'Having our lead pipeline, encrypted customer threads, and release milestones in one workspace cut our weekly syncs in half and kept every engineer informed.',
  },
  {
    name: 'Samira Patel',
    role: 'Product Manager',
    initials: 'SP',
    avatarBg: 'bg-[#F472B6]/20 text-[#F472B6]',
    glowClass: 'from-[#7214FF]/30 via-[#0F1736] to-[#3B82F6]/25',
    quote:
      'We migrated our entire customer onboarding flow in an afternoon. The reporting views and deal tracking alerts make it effortless to spot accounts that need attention.',
  },
  {
    name: 'Devon Clark',
    role: 'Staff Engineer',
    initials: 'DC',
    avatarBg: 'bg-[#A855F7]/20 text-[#C084FC]',
    glowClass: 'from-[#2563EB]/25 via-[#0F1736] to-[#10B981]/25',
    quote:
      'End-to-end encryption and open-source verification sold our security team immediately, and the clean API meant zero friction connecting our internal tools.',
  },
]

const MOBILE_EVENTS = [
  { title: 'Design Sync', time: '9:35 - 10:00 AM', faded: false },
  { title: 'Team all-hands', time: '9:35 - 10:00 AM', faded: false },
  { title: 'Growth', time: '9:35 - 10:00 AM', faded: false },
  { title: 'Design Sync', time: '9:35 - 10:00 AM', faded: true },
]

const CHART_DAYS = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const Y_LABELS = ['100k', '10k', '5k', '0']

type PeriodKey = 'Today' | 'Last 7 days' | 'Last 30 days'

interface PeriodMetric {
  value: string
  change: string
  positive: boolean
}

interface PeriodData {
  metrics: PeriodMetric[]
  linePath: string
  endTopClass: string
}

const PERIOD_OPTIONS: PeriodKey[] = ['Today', 'Last 7 days', 'Last 30 days']

const PERIOD_DATA: Record<PeriodKey, PeriodData> = {
  Today: {
    metrics: [
      { value: '$59,158', change: '+15%', positive: true },
      { value: '2,984', change: '+11%', positive: true },
      { value: '698', change: '-5%', positive: false },
      { value: '$658', change: '+15%', positive: true },
    ],
    linePath:
      'M 0 112 C 25 130, 45 154, 65 154 C 85 154, 95 140, 115 142 C 135 144, 150 172, 178 172 C 202 172, 212 126, 232 126 L 278 126 C 296 126, 310 86, 336 80 L 424 72 C 446 70, 460 120, 482 120 L 520 120 C 538 120, 550 86, 568 86 C 586 86, 602 118, 618 118 C 638 118, 672 52, 692 52 C 706 52, 714 78, 728 78 C 742 78, 750 68, 760 68',
    endTopClass: 'top-[32%]',
  },
  'Last 7 days': {
    metrics: [
      { value: '$312,490', change: '+22%', positive: true },
      { value: '8,412', change: '+18%', positive: true },
      { value: '2,145', change: '+7%', positive: true },
      { value: '$4,120', change: '-3%', positive: false },
    ],
    linePath:
      'M 0 140 C 30 128, 60 105, 95 108 C 130 112, 160 135, 190 124 C 225 112, 250 74, 285 78 C 320 82, 345 96, 380 84 C 415 72, 440 46, 475 52 C 510 58, 535 90, 570 80 C 605 70, 635 34, 665 40 C 700 46, 730 56, 760 44',
    endTopClass: 'top-[19%]',
  },
  'Last 30 days': {
    metrics: [
      { value: '$1,284,900', change: '+34%', positive: true },
      { value: '24,610', change: '+29%', positive: true },
      { value: '9,830', change: '+14%', positive: true },
      { value: '$18,450', change: '+19%', positive: true },
    ],
    linePath:
      'M 0 156 C 35 148, 65 138, 95 126 C 130 112, 155 120, 190 102 C 225 84, 255 92, 285 74 C 320 54, 345 64, 380 56 C 415 48, 445 66, 475 50 C 510 32, 540 44, 570 36 C 605 26, 635 38, 665 28 C 700 18, 730 28, 760 22',
    endTopClass: 'top-[8%]',
  },
}

function BrandLogo() {
  return (
    <a href="#home" className="flex items-center gap-2.5 focus:outline-none">
      <span className="relative flex h-7 w-7 items-center justify-center rounded-lg border-2 border-white">
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#7214FF] ring-2 ring-[#060B27]" />
      </span>
      <span className="text-xl font-bold tracking-tight text-white">
        Product<span className="text-[#7214FF]">.</span>
      </span>
    </a>
  )
}

function AvatarIllustration() {
  return (
    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[#F4A6B8] sm:h-12 sm:w-12">
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
        <path d="M12 64c0-11 9-18 20-18s20 7 20 18" fill="#1C192E" />
        <path d="M26 46h12l-6 7z" fill="#7C3AED" />
        <rect x="27" y="38" width="10" height="10" rx="4" fill="#A5694F" />
        <circle cx="20" cy="29" r="3.5" fill="#A5694F" />
        <circle cx="44" cy="29" r="3.5" fill="#A5694F" />
        <rect x="21" y="16" width="22" height="26" rx="11" fill="#B87A5C" />
        <path
          d="M20 26c0-9 5-14 12-14s12 5 12 14c0-3-3-5-6-5-3 0-4 1-6 1s-3-1-6-1c-3 0-6 2-6 5z"
          fill="#1B1626"
        />
        <circle cx="34" cy="14" r="4" fill="#1B1626" />
        <circle cx="27" cy="28" r="1.5" fill="#1B1626" />
        <circle cx="37" cy="28" r="1.5" fill="#1B1626" />
        <path d="M24.5 24.5h4.5M35 24.5h4.5" stroke="#1B1626" strokeWidth="1.4" strokeLinecap="round" />
        <path
          d="M21 30c0 7 5 12 11 12s11-5 11-12c-2 3-5 4.5-11 4.5S23 33 21 30z"
          fill="#1B1626"
        />
        <path d="M29 35.5c1.8 1.2 4.2 1.2 6 0" stroke="#F4A6B8" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  )
}

function DashboardPreview() {
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodKey>('Today')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([])

  const activeData = PERIOD_DATA[selectedPeriod]

  useEffect(() => {
    if (!dropdownOpen) return

    const handlePointerDown = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [dropdownOpen])

  const focusOption = (index: number) => {
    const clamped = (index + PERIOD_OPTIONS.length) % PERIOD_OPTIONS.length
    optionRefs.current[clamped]?.focus()
  }

  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setDropdownOpen(true)
      const currentIdx = PERIOD_OPTIONS.indexOf(selectedPeriod)
      requestAnimationFrame(() => focusOption(currentIdx))
    }
  }

  const handleOptionKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      focusOption(index + 1)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      focusOption(index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusOption(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      focusOption(PERIOD_OPTIONS.length - 1)
    }
  }

  return (
    <div className="mx-auto mt-12 w-full max-w-[920px] sm:mt-16">
      <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0C112B] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.75)]">
        {/* Window Chrome */}
        <div className="flex h-9 items-center gap-2 border-b border-white/[0.06] bg-[#1E223D] px-4">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3A3F5C]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3A3F5C]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3A3F5C]" />
        </div>

        {/* Dashboard Content */}
        <div className="p-4 sm:p-7 md:p-8">
          {/* Greeting Row */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-left">
              <AvatarIllustration />
              <div>
                <h2 className="text-base font-semibold text-white sm:text-xl">
                  Hello Alex!
                </h2>
                <p className="mt-0.5 text-xs text-[#8F9BB7] sm:text-sm">
                  We hope you&apos;re having a great night.
                </p>
              </div>
            </div>

            <div ref={dropdownRef} className="relative">
              <button
                ref={triggerRef}
                type="button"
                aria-haspopup="listbox"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((prev) => !prev)}
                onKeyDown={handleTriggerKeyDown}
                className="flex items-center gap-2.5 rounded-lg border border-white/[0.08] bg-[#101635] px-3.5 py-2 text-xs font-medium text-[#D1D5DB] transition-colors hover:border-white/20 hover:text-white focus:border-[#7214FF] focus:outline-none sm:text-sm"
              >
                <svg
                  className="h-4 w-4 text-[#8F9BB7]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>{selectedPeriod}</span>
                <svg
                  className={`h-3.5 w-3.5 text-[#8F9BB7] transition-transform ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {dropdownOpen && (
                <div
                  role="listbox"
                  aria-label="Select time period"
                  className="absolute right-0 top-full z-20 mt-2 w-40 rounded-lg border border-white/[0.1] bg-[#101635] p-1 shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
                >
                  {PERIOD_OPTIONS.map((option, idx) => {
                    const isSelected = option === selectedPeriod
                    return (
                      <button
                        key={option}
                        ref={(el) => {
                          optionRefs.current[idx] = el
                        }}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setSelectedPeriod(option)
                          setDropdownOpen(false)
                          triggerRef.current?.focus()
                        }}
                        onKeyDown={(e) => handleOptionKeyDown(e, idx)}
                        className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs font-medium transition-colors focus:outline-none sm:text-sm ${
                          isSelected
                            ? 'bg-[#7214FF]/25 text-white'
                            : 'text-[#8F9BB7] hover:bg-white/[0.06] hover:text-white focus:bg-white/[0.06] focus:text-white'
                        }`}
                      >
                        <span>{option}</span>
                        {isSelected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
                        )}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="my-5 border-t border-white/[0.06] sm:my-6" />

          {/* Stat Cards (2x2 on phone, 4-col on desktop) */}
          <div className="grid grid-cols-2 gap-3 sm:gap-3.5 lg:grid-cols-4 lg:gap-4">
            {STAT_CARDS.map((stat, idx) => {
              const metric = activeData.metrics[idx]
              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/[0.06] bg-[#090D24] p-3.5 text-left sm:p-5"
                >
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-lg ${stat.iconBg}`}
                  >
                    {stat.icon}
                  </div>
                  <div className="mt-3.5 flex flex-wrap items-center gap-1.5 sm:mt-4 sm:gap-2">
                    <span className="text-[11px] text-[#8F9BB7] sm:text-xs">{stat.label}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                        metric.positive
                          ? 'bg-[#0E312D] text-[#34D399]'
                          : 'bg-[#331629] text-[#F43F5E]'
                      }`}
                    >
                      {metric.change}
                    </span>
                  </div>
                  <p className="mt-1.5 text-lg font-bold tracking-tight text-white sm:text-2xl">
                    {metric.value}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Area Line Chart */}
          <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#090D24] p-4 sm:mt-5 sm:p-6">
            <div className="flex gap-3 sm:gap-5">
              <div className="flex flex-col justify-between pb-6 text-right text-[10px] text-[#5D688A] sm:text-[11px]">
                {Y_LABELS.map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>

              <div className="min-w-0 flex-1">
                <div className="relative h-40 w-full sm:h-48">
                  <svg
                    viewBox="0 0 760 190"
                    preserveAspectRatio="none"
                    className="h-full w-full overflow-visible"
                    aria-label="Weekly revenue trend chart"
                  >
                    <defs>
                      <linearGradient id="chartAreaGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7214FF" stopOpacity="0.38" />
                        <stop offset="100%" stopColor="#7214FF" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {[0, 95, 190, 285, 380, 475, 570, 665, 760].map((x) => (
                      <line
                        key={x}
                        x1={x}
                        y1="6"
                        x2={x}
                        y2="176"
                        stroke="rgba(255,255,255,0.06)"
                        strokeDasharray="3 4"
                        strokeWidth="1"
                      />
                    ))}

                    <path
                      d={`${activeData.linePath} L 760 176 L 0 176 Z`}
                      fill="url(#chartAreaGradient)"
                    />

                    <path
                      d={activeData.linePath}
                      fill="none"
                      stroke="#7C3AED"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <span
                    className={`absolute right-[-5px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#A855F7] bg-[#090D24] shadow-[0_0_10px_rgba(168,85,247,0.85)] transition-all duration-300 ${activeData.endTopClass}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
                  </span>
                </div>

                <div className="mt-2 flex items-center justify-between text-[10px] text-[#5D688A] sm:text-[11px]">
                  {CHART_DAYS.map((day, idx) => (
                    <span key={`${day}-${idx}`}>{day}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative mx-auto max-w-[1080px] px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-[540px] bg-gradient-to-b from-white via-[#F1F3F9] to-[#8E96B0] bg-clip-text text-3xl font-bold leading-[1.18] tracking-[-0.02em] text-transparent sm:text-4xl md:text-[42px]">
          Powerful features to help you manage all your leads
        </h2>
        <p className="max-w-[380px] text-sm leading-relaxed text-[#8F9BB7]">
          Organize every customer touchpoint, automate follow-ups, and give your
          engineering and sales teams full visibility across the funnel.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="rounded-xl border border-white/[0.08] bg-[#0B102B]/90 p-7 text-left transition-colors hover:border-white/[0.16]"
          >
            <div>{feature.icon}</div>
            <h3 className="mt-6 text-lg font-semibold text-white">{feature.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#8F9BB7]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

function EssentialAppsSection() {
  return (
    <section
      id="essential-apps"
      className="relative mx-auto max-w-[1080px] px-5 py-16 sm:px-8 sm:py-24"
    >
      {/* Section Heading */}
      <div className="text-center">
        <h2 className="bg-gradient-to-b from-white via-[#F1F3F9] to-[#8E96B0] bg-clip-text text-3xl font-bold leading-[1.2] tracking-[-0.02em] text-transparent sm:text-4xl md:text-[42px]">
          Essential apps that protect your
        </h2>
        <div className="mx-auto mt-2.5 grid max-w-[300px] grid-cols-2 justify-items-center gap-x-4 gap-y-2 text-2xl font-bold tracking-[-0.02em] text-[#CBD5E1] sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-4 sm:text-3xl md:text-[38px]">
          <span className="inline-flex items-center gap-2">
            <svg className="h-6 w-6 text-white sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
            <span>Email,</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <svg className="h-6 w-6 text-white sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm-7-8l1.2 2.4 2.6.4-1.9 1.8.4 2.6-2.3-1.2-2.3 1.2.4-2.6-1.9-1.8 2.6-.4L12 12z" />
            </svg>
            <span>Events,</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <svg className="h-6 w-6 text-white sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
            </svg>
            <span>Files,</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <svg className="h-6 w-6 text-white sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 9H8v-2h5v2zm3 4H8v-2h8v2z" />
            </svg>
            <span>Documents</span>
          </span>
        </div>
      </div>

      {/* Top Wide Card: Encrypted Inbox */}
      <div className="relative mt-12 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B102B] p-6 sm:p-10 md:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#7214FF]/25 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#0EA5E9]/20 blur-[100px]"
        />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="text-left lg:col-span-5">
            <h3 className="text-2xl font-bold leading-snug text-white sm:text-[28px]">
              End-to-end encrypted inbox and messages
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#8F9BB7]">
              Keep every customer thread private by default with zero-access encryption,
              verified sender keys, and seamless team handoffs.
            </p>
            <a
              href="#open-source"
              className="mt-7 inline-flex items-center justify-center rounded-full border border-white/15 bg-[#121836]/80 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-[#192147]"
            >
              Learn More
            </a>
          </div>

          {/* Inbox Mockup */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-white/[0.08] bg-[#080D26]/90 p-4 sm:p-5">
              {/* Toolbar */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-xs text-[#8F9BB7]">
                    ✕
                  </span>
                  <div className="flex items-center rounded-md border border-white/10 bg-white/[0.03] text-xs text-[#8F9BB7]">
                    <span className="px-2 py-1">↓</span>
                    <span className="border-l border-white/10 px-2 py-1">↑</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  {['↩', '↩', '↪'].map((symbol, i) => (
                    <span
                      key={i}
                      className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-xs text-[#CBD5E1]"
                    >
                      {symbol}
                    </span>
                  ))}
                </div>
              </div>

              <h4 className="mt-4 text-left text-sm font-semibold text-white">
                Invitation to present at the team meetup
              </h4>

              {/* Email Thread Items */}
              <div className="mt-3 space-y-3">
                {[
                  {
                    name: 'Jordan Lee',
                    email: 'jordan.lee@example.com',
                    date: 'Dec 8, 2026',
                    initials: 'JL',
                    avatarBg: 'bg-[#3B82F6]',
                    body: 'Thanks for sharing the architecture slides. Our security team reviewed the encryption spec and is ready for Thursday.',
                  },
                  {
                    name: 'Taylor Brooks',
                    email: 'taylor.brooks@example.com',
                    date: 'Dec 8, 2026',
                    initials: 'TB',
                    avatarBg: 'bg-[#F59E0B]',
                    body: 'Sounds great—I have added the updated demo environment link and invited the lead engineers to the calendar hold.',
                  },
                ].map((msg) => (
                  <div
                    key={msg.name}
                    className="rounded-lg border border-white/[0.07] bg-[#0C1230]/80 p-3.5 text-left"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[11px] font-bold text-white ${msg.avatarBg}`}
                        >
                          {msg.initials}
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-white">{msg.name}</p>
                          <p className="text-[11px] text-[#64748B]">{msg.email}</p>
                        </div>
                      </div>
                      <span className="shrink-0 text-[11px] text-[#64748B]">{msg.date}</span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#8F9BB7]">{msg.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 2-Column Bento Row */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Mobile Applications Card */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B102B] p-6 sm:p-8 lg:col-span-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-[#14B8A6]/20 blur-[80px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-[#7214FF]/25 blur-[90px]"
          />

          {/* Phone Mockup */}
          <div className="relative mx-auto w-full max-w-[260px] pt-2">
            <div className="rounded-t-[26px] border border-b-0 border-white/15 bg-[#0A1026]/95 p-4 pb-6">
              <div className="mb-3 flex items-center gap-2">
                <span className="text-[10px] font-semibold tracking-wider text-[#94A3B8]">
                  WED
                </span>
                <span className="rounded bg-[#EF4444] px-1.5 py-0.5 text-[10px] font-bold text-white">
                  8
                </span>
              </div>

              <div className="space-y-2.5">
                {MOBILE_EVENTS.map((ev, idx) => (
                  <div
                    key={`${ev.title}-${idx}`}
                    className={`flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#101736]/90 px-3 py-2.5 ${
                      ev.faded ? 'opacity-25' : ''
                    }`}
                  >
                    <div className="text-left">
                      <p className="text-xs font-semibold text-white">{ev.title}</p>
                      <p className="mt-0.5 text-[10px] text-[#64748B]">{ev.time}</p>
                    </div>
                    <div className="flex -space-x-1.5">
                      <span className="h-5 w-5 rounded-full border border-[#101736] bg-[#38BDF8]" />
                      <span className="h-5 w-5 rounded-full border border-[#101736] bg-[#A855F7]" />
                      <span className="h-5 w-5 rounded-full border border-[#101736] bg-[#EC4899]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B102B] to-transparent" />
          </div>

          <div className="relative mt-4 text-left">
            <h3 className="text-2xl font-bold text-white">Mobile applications</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#8F9BB7]">
              Stay on top of upcoming calls, deal updates, and encrypted notifications from
              anywhere with our native iOS and Android apps.
            </p>
          </div>
        </div>

        {/* Upload, Share, and Preview Any File Card */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B102B] p-6 sm:p-8 lg:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#7214FF]/25 blur-[90px]"
          />

          <div className="relative text-left">
            <h3 className="text-2xl font-bold text-white sm:text-[28px]">
              Upload, share, and preview any file
            </h3>
            <p className="mt-3 max-w-[460px] text-sm leading-relaxed text-[#8F9BB7]">
              Attach specs, contracts, and code snippets directly to customer records with
              instant browser previews and granular access controls.
            </p>
          </div>

          {/* File Table Mockup */}
          <div className="relative mt-6 overflow-hidden rounded-xl border border-white/[0.08] bg-[#090D24]/90">
            <div className="grid grid-cols-12 items-center border-b border-white/[0.06] px-4 py-3 text-left text-[11px] font-medium text-[#5D688A]">
              <div className="col-span-8 flex items-center gap-3 sm:col-span-6">
                <span className="h-3.5 w-3.5 rounded border border-white/20" />
                <span>Name ↑</span>
              </div>
              <div className="hidden sm:col-span-3 sm:block">Type</div>
              <div className="col-span-4 text-right sm:col-span-3">Size</div>
            </div>

            <div className="divide-y divide-white/[0.06]">
              {FILE_ROWS.map((row) => (
                <div
                  key={row.name}
                  className={`grid grid-cols-12 items-center px-4 py-3.5 text-left text-xs ${
                    row.faded ? 'opacity-40' : ''
                  }`}
                >
                  <div className="col-span-8 flex items-center gap-3 sm:col-span-6">
                    {row.checked ? (
                      <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded bg-[#7214FF] text-[9px] font-bold text-white">
                        ✓
                      </span>
                    ) : (
                      <span className="h-3.5 w-3.5 shrink-0 rounded border border-white/20" />
                    )}
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${row.iconBg}`}
                    >
                      {row.icon}
                    </span>
                    <span className="font-medium text-[#E2E8F0]">{row.name}</span>
                  </div>
                  <div className="hidden text-[#8F9BB7] sm:col-span-3 sm:block">{row.type}</div>
                  <div className="col-span-4 text-right text-[#8F9BB7] sm:col-span-3">{row.size}</div>
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0B102B] to-transparent" />
          </div>
        </div>
      </div>

      {/* Bottom CTAs */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#newsletter"
          className="inline-flex items-center justify-center rounded-full bg-[#7214FF] px-7 py-3 text-sm font-medium text-white shadow-[0_0_28px_rgba(114,20,255,0.5)] transition-colors hover:bg-[#822EFF]"
        >
          Get Started
        </a>
        <a
          href="#features"
          className="inline-flex items-center justify-center rounded-full border border-white/15 bg-[#121836]/80 px-7 py-3 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-[#192147]"
        >
          Browse all features
        </a>
      </div>
    </section>
  )
}

function OpenSourceSection() {
  return (
    <section
      id="open-source"
      className="relative mx-auto max-w-[1080px] px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B102B]/90 p-6 sm:p-10 md:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#7214FF]/25 blur-[110px]"
        />

        {/* Top Row: Heading + Code Snippets */}
        <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="text-left lg:col-span-5">
            <h2 className="bg-gradient-to-b from-white via-[#F1F3F9] to-[#8E96B0] bg-clip-text text-3xl font-bold leading-[1.18] tracking-[-0.02em] text-transparent sm:text-4xl">
              Transparent, audited, &amp; open source
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#8F9BB7]">
              Inspect our cryptographic primitives, verify every release build, and self-host
              core services with full confidence in how your data is handled.
            </p>
            <a
              href="#features"
              className="mt-7 inline-flex items-center justify-center rounded-full border border-white/15 bg-[#121836]/80 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-[#192147]"
            >
              Browse all features
            </a>
          </div>

          {/* Code Cards */}
          <div className="relative text-left lg:col-span-7">
            <div className="relative z-10 max-w-[460px] rounded-xl border border-white/[0.08] border-l-2 border-l-[#7214FF]/70 bg-[#0A0F28]/95 p-5 font-mono text-[11px] leading-relaxed shadow-xl sm:text-xs">
              <p className="text-[#CBD5E1]">
                <span className="text-[#818CF8]">const</span> salt = srp.
                <span className="text-[#FB7185]">generateSalt</span>();
              </p>
              <p className="text-[#CBD5E1]">
                <span className="text-[#818CF8]">const</span> masterSecret ={' '}
                <span className="text-[#818CF8]">await</span>{' '}
                <span className="text-[#FB7185]">createKeyFromSecret</span>(password, salt);
              </p>
              <p className="mt-3 text-[#CBD5E1]">
                <span className="text-[#818CF8]">const</span> verifierPrivateKey ={' '}
                <span className="text-[#818CF8]">await</span>{' '}
                <span className="text-[#FB7185]">createSRPKey</span>(password, salt);
              </p>
              <p className="text-[#CBD5E1]">
                <span className="text-[#818CF8]">const</span> verifier = srp.
                <span className="text-[#FB7185]">deriveVerifier</span>(verifierPrivateKey);
              </p>
            </div>

            <div className="mt-4 max-w-[460px] rounded-xl border border-white/[0.08] bg-[#080D24]/90 p-5 font-mono text-[11px] leading-relaxed text-[#64748B] sm:-mt-3 sm:ml-auto">
              <p>{'// recoverySigningPublicKey is the public key component of the'}</p>
              <p>{'// keypair used to sign SSS shards. Upon share re-combination,'}</p>
              <p>{'// the client verifies attached signatures of each shard to'}</p>
              <p>{'// confirm that the shard is authentic and intact.'}</p>
            </div>
          </div>
        </div>

        {/* Bottom Row: Product Mail & Product UI */}
        <div className="relative mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Product Mail */}
          <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#090E27] px-6 pt-6 sm:px-8 sm:pt-8">
            <div className="text-left">
              <h3 className="text-xl font-bold text-white">Product Mail</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#8F9BB7]">
                Send and receive encrypted customer updates directly from your CRM without
                exposing metadata to third-party relays.
              </p>
            </div>

            <div className="relative mt-6 rounded-t-xl border border-b-0 border-white/[0.08] bg-[#0D1330] p-5 pb-6 text-left">
              <p className="text-sm font-semibold text-white">New Message</p>

              <div className="mt-3.5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                  <div className="flex items-center gap-3">
                    <span className="w-12 text-[#64748B]">To</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-2.5 py-0.5 text-[11px] text-[#E2E8F0]">
                      <span>Alex M.</span>
                      <span className="text-[#8F9BB7]">×</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-[#64748B]">
                    <span>CC</span>
                    <span>BCC</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 border-b border-white/[0.06] pb-2.5">
                  <span className="w-12 text-[#64748B]">Subject</span>
                  <span className="text-[#CBD5E1]">Quarterly security audit</span>
                </div>

                <div className="flex items-center gap-3 border-b border-white/[0.06] pb-2.5">
                  <span className="w-12 text-[#64748B]">From</span>
                  <span className="text-[#CBD5E1]">alex@example.com</span>
                </div>

                <p className="pt-1 text-[#64748B]">
                  Sharing the latest key verification report...
                </p>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#090E27] to-transparent" />
            </div>
          </div>

          {/* Product UI */}
          <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#090E27] px-6 pt-6 sm:px-8 sm:pt-8">
            <div className="text-left">
              <h3 className="text-xl font-bold text-white">Product UI</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#8F9BB7]">
                Build consistent, accessible workflows with our open-source component tokens
                and keyboard-first interface primitives.
              </p>
            </div>

            <div className="relative mt-6 space-y-3 pb-6">
              <div className="grid grid-cols-12 gap-2.5">
                <div className="col-span-4 space-y-2 rounded-lg border border-white/[0.07] bg-[#0D1330] p-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-sm bg-white/15" />
                    <span className="h-2 flex-1 rounded-full bg-white/15" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#38BDF8]/40" />
                    <span className="h-2 flex-1 rounded-full bg-[#38BDF8]/60" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#7214FF]/40" />
                    <span className="h-2 flex-1 rounded-full bg-[#7214FF]/70" />
                  </div>
                </div>

                <div className="col-span-3 space-y-2 rounded-lg border border-white/[0.07] bg-[#0D1330] p-2.5">
                  <div className="h-2 w-10 rounded-full bg-white/15" />
                  <div className="h-2 w-full rounded-full bg-white/10" />
                  <div className="h-2 w-3/4 rounded-full bg-white/10" />
                </div>

                <div className="col-span-3 space-y-2 rounded-lg border border-white/[0.07] bg-[#0D1330] p-2.5">
                  <div className="h-2 w-12 rounded-full bg-white/15" />
                  <div className="h-2 w-full rounded-full bg-white/10" />
                  <div className="h-2 w-5/6 rounded-full bg-white/10" />
                  <div className="h-2 w-2/3 rounded-full bg-white/10" />
                </div>

                <div className="col-span-2 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-1">
                    <span className="h-3.5 w-3.5 rounded bg-[#7214FF]" />
                    <span className="h-3.5 w-3.5 rounded bg-[#A855F7]" />
                    <span className="h-3.5 w-3.5 rounded bg-[#22D3EE]" />
                  </div>
                  <div className="h-4 rounded bg-[#0D1330] border border-white/[0.07]" />
                  <div className="h-7 rounded bg-[#0D1330] border border-white/[0.07]" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 opacity-60">
                <div className="space-y-1.5 rounded-lg border border-white/[0.07] bg-[#0D1330] p-2.5">
                  <div className="h-2 w-1/2 rounded-full bg-white/15" />
                  <div className="h-2 w-full rounded-full bg-white/10" />
                </div>
                <div className="space-y-1.5 rounded-lg border border-white/[0.07] bg-[#0D1330] p-2.5">
                  <div className="h-2 w-2/3 rounded-full bg-white/15" />
                  <div className="h-2 w-5/6 rounded-full bg-white/10" />
                </div>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#090E27] to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  const [activeOffset, setActiveOffset] = useState(0)

  const orderedTestimonials = TESTIMONIALS.map(
    (_, idx) => TESTIMONIALS[(idx + activeOffset) % TESTIMONIALS.length],
  )

  const handlePrev = () => {
    setActiveOffset((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  const handleNext = () => {
    setActiveOffset((prev) => (prev + 1) % TESTIMONIALS.length)
  }

  return (
    <section
      id="testimonials"
      className="relative mx-auto max-w-[1080px] px-5 py-16 text-center sm:px-8 sm:py-24"
    >
      <h2 className="bg-gradient-to-b from-white via-[#F1F3F9] to-[#8E96B0] bg-clip-text text-3xl font-bold tracking-[-0.02em] text-transparent sm:text-4xl md:text-[42px]">
        What our clients say
      </h2>
      <p className="mx-auto mt-4 max-w-[540px] text-sm leading-relaxed text-[#8F9BB7]">
        Teams across SaaS, developer tools, and infrastructure rely on Product to keep
        customer relationships fast, transparent, and secure.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-6">
        {orderedTestimonials.map((item) => (
          <div key={item.name} className="relative pb-5">
            {/* Back gradient glow plate */}
            <div
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 h-28 rounded-xl border border-white/10 bg-gradient-to-r ${item.glowClass}`}
            />

            {/* Foreground testimonial card */}
            <div className="relative mx-3 flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0B102B] p-6 text-left shadow-xl">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${item.avatarBg}`}
                    >
                      {item.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{item.name}</p>
                      <p className="text-xs text-[#64748B]">{item.role}</p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="select-none font-serif text-4xl leading-none text-white/[0.08]"
                  >
                    &rdquo;
                  </span>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#CBD5E1] sm:text-[13px]">
                  {item.quote}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Carousel Controls */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous testimonial"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0D1330] text-[#8F9BB7] transition-colors hover:border-white/25 hover:text-white"
        >
          ←
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next testimonial"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0D1330] text-[#8F9BB7] transition-colors hover:border-white/25 hover:text-white"
        >
          →
        </button>
      </div>
    </section>
  )
}

function CommunitySection() {
  return (
    <section
      id="community"
      className="relative mx-auto max-w-[1080px] px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B102B] px-6 py-16 text-center sm:px-12 sm:py-20">
        {/* Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#0EA5E9]/20 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#7214FF]/25 blur-[100px]"
        />

        {/* Decorative Sparkles & Clouds */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1000 420"
          preserveAspectRatio="none"
        >
          {/* Clouds */}
          <path d="M110 120c15-16 42-14 55 0 10-8 25-6 31 5H98c2-5 7-5 12-5z" fill="rgba(255,255,255,0.06)" />
          <path d="M770 155c18-24 54-22 70 0 12-10 30-7 38 7H754c3-7 9-7 16-7z" fill="rgba(255,255,255,0.06)" />

          {/* 4-point Sparkles */}
          <path d="M180 235l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="#34D399" opacity="0.85" />
          <path d="M815 275l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#3B82F6" opacity="0.85" />
          <circle cx="260" cy="115" r="2.5" fill="#A855F7" opacity="0.7" />
          <circle cx="715" cy="105" r="2.5" fill="#38BDF8" opacity="0.7" />

          {/* Bottom Hills Silhouette */}
          <path
            d="M0 375 C 120 330, 210 310, 310 345 C 400 375, 480 355, 580 335 C 690 312, 790 360, 1000 330 L 1000 420 L 0 420 Z"
            fill="#14193D"
            opacity="0.75"
          />
          <path
            d="M0 395 C 150 355, 250 390, 410 375 C 570 360, 680 395, 840 365 C 920 350, 965 360, 1000 375 L 1000 420 L 0 420 Z"
            fill="#1B214D"
            opacity="0.6"
          />
        </svg>

        {/* Foreground Content */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl text-[#5865F2]">
            <svg className="h-11 w-11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
            </svg>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
            Join the community
          </h2>
          <p className="mx-auto mt-3.5 max-w-[440px] text-sm leading-relaxed text-[#8F9BB7]">
            Join our community of developers and contribute to a more private internet.
            Start for free.
          </p>
          <span className="mt-7 inline-flex items-center justify-center rounded-full bg-[#5865F2] px-7 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(88,101,242,0.45)]">
            Join Discord
          </span>
        </div>
      </div>
    </section>
  )
}

interface NewsItem {
  title: string
  outlet: string
  summary: string
  date: string
  graphic: React.ReactNode
}

const NEWS_ITEMS: NewsItem[] = [
  {
    title: 'How Engineering Teams Are Moving to Encrypted Workflows',
    outlet: 'DevStack Weekly',
    summary:
      'Product launches zero-knowledge pipeline sync for distributed product teams looking to keep customer records private.',
    date: 'December 8, 2026',
    graphic: (
      <div className="relative flex h-full w-full items-center justify-center">
        <span className="absolute right-8 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#34D399] text-[#060B27] shadow-lg">
          ★
        </span>
        <div className="-rotate-6 rounded-lg border border-white/10 bg-[#0E1535] p-3 shadow-xl">
          <p className="text-[10px] font-semibold text-[#8F9BB7]">2,100</p>
          <div className="mt-2 flex items-end gap-1.5">
            <span className="h-4 w-2.5 rounded-t bg-[#7214FF]/60" />
            <span className="h-6 w-2.5 rounded-t bg-[#7214FF]/75" />
            <span className="h-5 w-2.5 rounded-t bg-[#7214FF]/70" />
            <span className="h-8 w-2.5 rounded-t bg-[#7214FF]" />
            <span className="h-9 w-2.5 rounded-t bg-[#A855F7]" />
          </div>
        </div>
        <div className="ml-3 mt-8 rotate-6 rounded-lg border border-white/10 bg-[#0E1535] px-3.5 py-2.5 text-center shadow-xl">
          <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-[#38BDF8]/20 text-[10px] text-[#38BDF8]">
            ↗
          </span>
          <p className="mt-1.5 text-sm font-bold text-white">85</p>
          <p className="text-[9px] text-[#64748B]">Complete</p>
        </div>
      </div>
    ),
  },
  {
    title: 'Why Unified CRM Pipelines Cut Release Coordination Time',
    outlet: 'CloudPulse Journal',
    summary:
      'A closer look at how technical founders connect customer feedback, deal stages, and sprint planning in one place.',
    date: 'December 8, 2026',
    graphic: (
      <div className="relative flex h-full w-full items-center justify-center">
        <span className="absolute left-12 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#FBBF24] text-[#060B27] shadow-lg">
          ★
        </span>
        <div className="mt-8 -rotate-6 rounded-lg border border-white/10 bg-[#0E1535] px-3.5 py-2.5 text-center shadow-xl">
          <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-[#7214FF]/25 text-[10px] text-[#A855F7]">
            ılı
          </span>
          <p className="mt-1.5 text-sm font-bold text-white">134</p>
          <p className="text-[9px] text-[#64748B]">Project</p>
        </div>
        <div className="ml-3 rotate-3 rounded-lg border border-white/10 bg-[#0E1535] p-3 shadow-xl">
          <p className="text-[9px] font-medium text-[#8F9BB7]">Dashboard Report</p>
          <svg className="mt-2 h-10 w-24" viewBox="0 0 100 40" fill="none">
            <path d="M2 32 C 20 12, 40 28, 60 14 C 75 4, 88 18, 98 8" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" />
            <path d="M2 36 C 24 24, 48 34, 70 22 C 82 16, 90 26, 98 18" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    ),
  },
  {
    title: 'Open-Source Audits Set a New Standard for SaaS Privacy',
    outlet: 'StackLedger Review',
    summary:
      'Independent reviewers verify the client-side key management architecture powering Product Mail and Product UI.',
    date: 'December 8, 2026',
    graphic: (
      <div className="relative flex h-full w-full items-center justify-center">
        <span className="absolute right-12 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#3B82F6] text-white shadow-lg">
          ★
        </span>
        <div className="-rotate-6 rounded-lg border border-white/10 bg-[#0E1535] p-3 text-center shadow-xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#38BDF8] border-t-[#7214FF]">
            <span className="text-[10px] font-bold text-white">264K</span>
          </div>
          <div className="mt-2 space-y-1">
            <div className="h-1.5 w-12 rounded-full bg-white/15" />
            <div className="h-1.5 w-8 rounded-full bg-white/10" />
          </div>
        </div>
        <div className="ml-3 mt-8 rotate-6 rounded-lg border border-white/10 bg-[#0E1535] px-3.5 py-2.5 text-center shadow-xl">
          <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-[#EC4899]/25 text-[10px] text-[#F472B6]">
            ◔
          </span>
          <p className="mt-1.5 text-sm font-bold text-white">45</p>
          <p className="text-[9px] text-[#64748B]">Assigned</p>
        </div>
      </div>
    ),
  },
]

function NewsSection() {
  return (
    <section
      id="blog"
      className="relative mx-auto max-w-[1080px] px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="bg-gradient-to-b from-white via-[#F1F3F9] to-[#8E96B0] bg-clip-text text-3xl font-bold tracking-[-0.02em] text-transparent sm:text-4xl">
          Product in the news
        </h2>
        <span className="inline-flex items-center justify-center rounded-full bg-[#7214FF] px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(114,20,255,0.45)]">
          Browse all news
        </span>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {NEWS_ITEMS.map((item) => (
          <article
            key={item.title}
            className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0B102B] p-5 text-left transition-colors hover:border-white/[0.16]"
          >
            <div>
              <div className="h-44 overflow-hidden rounded-lg border border-white/[0.06] bg-[#070B22] p-3">
                {item.graphic}
              </div>

              <p className="mt-4 text-[11px] font-medium text-[#A855F7]">{item.outlet}</p>
              <h3 className="mt-1.5 text-lg font-semibold leading-snug text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#8F9BB7] sm:text-sm">
                {item.summary}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs">
              <span className="text-[#64748B]">{item.date}</span>
              <span className="text-[#64748B]">Read more →</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="relative border-t border-white/[0.06]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-[#7214FF]/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1080px] px-5 pb-12 pt-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Logo + Newsletter */}
          <div className="lg:col-span-5">
            <BrandLogo />

            <div
              id="newsletter"
              className="mt-6 max-w-[360px] rounded-xl border border-white/[0.08] bg-[#0B102B] p-6 text-left"
            >
              <h3 className="text-base font-semibold text-white">
                Subscribe to our newsletter
              </h3>

              <form onSubmit={handleSubscribe} className="mt-4 space-y-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (subscribed) setSubscribed(false)
                  }}
                  placeholder="Enter your email"
                  aria-label="Email address"
                  required
                  className="w-full rounded-full border border-white/10 bg-[#070B22] px-4 py-2.5 text-sm text-white placeholder-[#5D688A] focus:border-[#7214FF] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#7214FF] py-2.5 text-sm font-medium text-white shadow-[0_0_20px_rgba(114,20,255,0.4)] transition-colors hover:bg-[#822EFF]"
                >
                  {subscribed ? 'Subscribed!' : 'Subscribe'}
                </button>
              </form>
            </div>
          </div>

          {/* Right: Link Column */}
          <div className="text-left lg:col-span-7 lg:flex lg:justify-end">
            <div>
              <h4 className="text-sm font-semibold text-white">Pages</h4>
              <ul className="mt-4 space-y-2.5 text-xs text-[#8F9BB7] sm:text-sm">
                <li>
                  <a href="#home" className="transition-colors hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#features" className="transition-colors hover:text-white">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#blog" className="transition-colors hover:text-white">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Attribution */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 text-left sm:flex-row sm:items-center">
          <div className="space-y-1 text-xs text-[#64748B]">
            <p>© 2026 Product</p>
            <p>
              Design based on &apos;
              <a
                href="https://www.figma.com/community/file/1205515619235206787/premium-saas-landing-page"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/30 underline-offset-2 transition-colors hover:text-white"
              >
                Premium SaaS landing page
              </a>
              &apos; by Webocean (
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/30 underline-offset-2 transition-colors hover:text-white"
              >
                CC BY 4.0
              </a>
              ). Rebuilt in React, TypeScript, and Tailwind.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {[
              {
                label: 'Facebook',
                icon: (
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                ),
              },
              {
                label: 'Twitter',
                icon: (
                  <path d="M22 5.92a8.24 8.24 0 0 1-2.36.65 4.13 4.13 0 0 0 1.81-2.27 8.21 8.21 0 0 1-2.61 1 4.1 4.1 0 0 0-7 3.74 11.64 11.64 0 0 1-8.45-4.29 4.16 4.16 0 0 0-.55 2.07 4.09 4.09 0 0 0 1.82 3.41 4.05 4.05 0 0 1-1.86-.51v.05a4.1 4.1 0 0 0 3.3 4 4.1 4.1 0 0 1-1.86.07 4.11 4.11 0 0 0 3.83 2.84A8.22 8.22 0 0 1 2 18.34a11.57 11.57 0 0 0 6.29 1.85A11.59 11.59 0 0 0 20 8.45v-.53A8.43 8.43 0 0 0 22 5.92z" />
                ),
              },
              {
                label: 'LinkedIn',
                icon: (
                  <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                ),
              },
              {
                label: 'Instagram',
                icon: (
                  <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.25a1.25 1.25 0 1 0-2.5 0 1.25 1.25 0 0 0 2.5 0zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
                ),
              },
            ].map((social) => (
              <span
                key={social.label}
                aria-label={social.label}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#0B102B] text-[#8F9BB7]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  {social.icon}
                </svg>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#060B27] text-white">
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-64 h-[520px] w-[520px] rounded-full bg-[#7214FF]/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-80 h-[520px] w-[520px] rounded-full bg-[#2563EB]/15 blur-[140px]"
      />

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#060B27]/80 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {NAV_LINKS.map((link) =>
              link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${
                    link.active
                      ? 'text-white'
                      : 'text-[#8F9BB7] hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ) : (
                <span
                  key={link.label}
                  className="cursor-default text-sm font-medium text-[#8F9BB7]/70"
                >
                  {link.label}
                </span>
              ),
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="#newsletter"
              className="inline-flex items-center justify-center rounded-full bg-[#7214FF] px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(114,20,255,0.45)] transition-colors hover:bg-[#822EFF]"
            >
              Get a demo
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-white transition-colors hover:bg-white/[0.08] md:hidden"
          >
            {mobileMenuOpen ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-white/[0.06] bg-[#080E2E] px-5 py-5 md:hidden">
            <nav className="flex flex-col gap-3" aria-label="Mobile">
              {NAV_LINKS.map((link) =>
                link.href ? (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      link.active
                        ? 'bg-white/[0.06] text-white'
                        : 'text-[#8F9BB7] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                ) : (
                  <span
                    key={link.label}
                    className="cursor-default rounded-lg px-3 py-2 text-sm font-medium text-[#8F9BB7]/70"
                  >
                    {link.label}
                  </span>
                ),
              )}
              <a
                href="#newsletter"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#7214FF] px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_20px_rgba(114,20,255,0.4)] transition-colors hover:bg-[#822EFF]"
              >
                Get a demo
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="mx-auto w-full">
        {/* HERO SECTION */}
        <section
          id="home"
          className="relative mx-auto max-w-[1200px] px-5 pb-16 pt-14 text-center sm:px-8 sm:pt-20 md:pb-24"
        >
          <h1 className="mx-auto max-w-[900px] bg-gradient-to-b from-white via-[#F1F3F9] to-[#8E96B0] bg-clip-text text-3xl font-bold leading-[1.14] tracking-[-0.02em] text-transparent sm:text-5xl md:text-[56px] lg:text-[62px]">
            A CRM dashboard for engineering teams
          </h1>

          <p className="mx-auto mt-5 max-w-[600px] text-sm leading-relaxed text-[#8F9BB7] sm:text-base">
            Manage pipelines, track customer conversations, and ship faster with a unified
            workspace built for modern engineering teams and growing startups.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#newsletter"
              className="inline-flex items-center justify-center rounded-full bg-[#7214FF] px-7 py-3 text-sm font-medium text-white shadow-[0_0_28px_rgba(114,20,255,0.5)] transition-colors hover:bg-[#822EFF]"
            >
              Get a demo
            </a>
            <a
              href="#newsletter"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-[#121836]/80 px-7 py-3 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-[#192147]"
            >
              View pricing
            </a>
          </div>

          <DashboardPreview />
        </section>

        {/* SECTION 2: POWERFUL FEATURES */}
        <FeaturesSection />

        {/* SECTION 3: ESSENTIAL APPS */}
        <EssentialAppsSection />

        {/* SECTION 4: TRANSPARENT, AUDITED, & OPEN SOURCE */}
        <OpenSourceSection />

        {/* SECTION 5: TESTIMONIALS */}
        <TestimonialsSection />

        {/* SECTION 6: JOIN THE COMMUNITY */}
        <CommunitySection />

        {/* SECTION 7: PRODUCT IN THE NEWS */}
        <NewsSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
