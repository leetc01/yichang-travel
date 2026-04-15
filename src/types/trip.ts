export interface LinkItem {
  label: string
  url: string
  variant?: 'primary' | 'secondary'
}

export interface StatItem {
  value: string
  label: string
}

export interface InfoCard {
  title: string
  description: string
}

export interface TimelineItem {
  time: string
  title: string
  description: string
  chips?: string[]
  actions?: LinkItem[]
}

export interface DayPlan {
  id: string
  title: string
  subtitle: string
  items: TimelineItem[]
}

export interface SpotItem {
  name: string
  image: string
  tags: string[]
  description: string
  highlights: string[]
  actions?: LinkItem[]
}

export interface BudgetItem {
  item: string
  cost: string
  note: string
}

export interface BudgetSection {
  items: BudgetItem[]
  title: string
  description: string
  chips: string[]
  alert?: string
}

export interface SourceGroup {
  title: string
  links: Array<{
    label: string
    url: string
  }>
  note?: string
}

export interface NotesGroup {
  title: string
  items: string[]
}

export interface NavItem {
  title: string
  description: string
  actions: LinkItem[]
}

export interface RouteVariant {
  id: string
  title: string
  summary: string
  chips: string[]
  routeCards: InfoCard[]
  reasonCards: InfoCard[]
  days: DayPlan[]
  budget: BudgetSection
  stayCards: InfoCard[]
  foodCards: InfoCard[]
  navCards: NavItem[]
}

export interface TripPlan {
  id: string
  city: string
  heroTitle: string
  heroSubtitle: string
  heroTags: string[]
  heroImage: string
  accent: string
  stats: StatItem[]
  statusTitle: string
  statusText: string
  routeCards: InfoCard[]
  reasonCards: InfoCard[]
  days: DayPlan[]
  spots: SpotItem[]
  budget: BudgetSection
  stayCards: InfoCard[]
  foodCards: InfoCard[]
  navCards: NavItem[]
  notes: NotesGroup[]
  sources: SourceGroup[]
  legacyArchivePath?: string
  routeVariants?: RouteVariant[]
}
