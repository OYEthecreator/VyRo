import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Bookmark,
  Briefcase,
  Calendar,
  ChevronDown,
  Clock3,
  Compass,
  Dumbbell,
  Fuel,
  HeartPulse,
  History,
  Home,
  Layers,
  Map,
  MapPin,
  Mic,
  Navigation,
  Plus,
  Route,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  Ticket,
  User,
  UtensilsCrossed,
  Wrench,
} from "lucide-react"
import { useState } from "react"
import "./user-home.css"

export function UserHome({
  location = { neighbourhood: "Lekki", city: "", country: "Nigeria" },
  onAsk,
  onSearch,
  onOpenRequest,
  onLocation,

}) {
  const cityLabel = `${location.neighbourhood}, ${location.city}`
const [activeCard, setActiveCard] = useState("go")
  const actionCards = [
    {
      id: "go",
      title: "Get somewhere",
      description: "Plan a trip, find routes & estimate time",
      icon: Navigation,
      active: true,
    },
    {
      id: "errands",
      title: "Run errands",
      description: "Multiple tasks in one trip",
      icon: Briefcase,
    },
    {
      id: "service",
      title: "Find a service",
      description: "Book, hire or get a quote",
      icon: Wrench,
    },
    {
      id: "explore",
      title: "Explore nearby",
      description: "Places, events & experiences",
      icon: Compass,
    },
    {
      id: "day",
      title: "Plan my day",
      description: "Organize tasks, stops & time",
      icon: Calendar,
    },
  ]

  const quickActions = [
    { id: "add-task", label: "Add task", icon: Plus, highlight: true },
    { id: "plan-trip", label: "Plan trip", icon: Route },
    { id: "saved", label: "Saved", icon: Bookmark },
    { id: "nearby", label: "Nearby", icon: MapPin },
    { id: "history", label: "History", icon: History },
  ]

  const dayFlowTasks = [
    { id: 1, title: "Pick up package", distance: "2.4 km", completed: true },
    { id: 2, title: "Grab lunch", distance: "3.1 km", completed: false },
    { id: 3, title: "Visit bookstore", distance: "4.7 km", completed: false },
    { id: 4, title: "Workout", distance: "5.2 km", completed: false },
  ]

  const discoverTabs = [
    { id: "all", label: "All", icon: Sparkles, active: true },
    { id: "food", label: "Food", icon: UtensilsCrossed },
    { id: "shopping", label: "Shopping", icon: ShoppingBag },
    { id: "fitness", label: "Fitness", icon: Dumbbell },
    { id: "health", label: "Health", icon: HeartPulse },
    { id: "events", label: "Events", icon: Ticket },
  ]

  const discoverCards = [
    {
      id: 1,
      title: "Top Restaurants",
      category: "Food",
      meta: "Nearby · 1.2 km",
      badge: null,
      image: "/images/discover-restaurants.jpg",
    },
    {
      id: 2,
      title: "City Events",
      category: "Music · Art · Lifestyle",
      meta: "This weekend",
      badge: "This Weekend",
      image: "/images/discover-events.jpg",
    },
    {
      id: 3,
      title: "Gyms & Fitness",
      category: "Fitness",
      meta: "Nearby · 1.8 km",
      badge: null,
      image: "/images/discover-gyms.jpg",
    },
  ]

  const savedDestinations = [
    { id: "home", label: "Home", sublabel: "Lekki", icon: Home },
    { id: "work", label: "Work", sublabel: "VI", icon: Briefcase },
    { id: "cafes", label: "Favorite Cafes", sublabel: "3 places", icon: UtensilsCrossed },
    { id: "gyms", label: "Gyms", sublabel: "2 places", icon: Dumbbell },
    { id: "more", label: "More", sublabel: "View all", icon: Bookmark },
  ]

  return (
    <div className="vyro-home">
      {/* SECTION 1 */}
      <section className="vyro-header">
        <div className="vyro-topbar">
         <div className="vyro-brand">
  <img
    src="/vyro-logo.png"
    alt="VyRo"
    className="vyro-logo-img"
  />
</div>
          <button
            type="button"
            className="vyro-location-chip"
            aria-label={`Location, currently ${cityLabel}`}
          >
            <MapPin size={14} />
            <span>{cityLabel}</span>
            <ChevronDown size={14} />
          </button>

          <div className="vyro-topbar-right">
            <button type="button" className="vyro-icon-btn vyro-notification-btn" aria-label="Notifications">
              <Bell size={18} />
              <span className="vyro-notification-dot" />
            </button>
            <button type="button" className="vyro-avatar-btn" aria-label="Profile">
              <User size={18} />
            </button>
          </div>
        </div>

      <div className="vyro-hero">
  <div className="vyro-hero-copy">
    {/* FIXED eyebrow — never switches */}
    <p className="vyro-greeting">GOOD MORNING.</p>

    {/* Rotating 3-slide stage */}
    <div className="vyro-hero-stage">
      <div className="vyro-hero-slide vyro-hero-slide-1">
        <h1 className="vyro-hero-title">
          Let&apos;s make
          <br />
          your city <span className="vyro-hero-accent">move.</span>
        </h1>
        <p className="vyro-hero-subtitle">Find. Do. Go. Explore.</p>
      </div>

      <div className="vyro-hero-slide vyro-hero-slide-2">
        <h1 className="vyro-hero-title">
          Everything you need,
          <br />
          <span className="vyro-hero-accent">right around</span> you.
        </h1>
        <p className="vyro-hero-subtitle">
          Discover places, people &amp; services nearby.
        </p>
      </div>

      <div className="vyro-hero-slide vyro-hero-slide-3">
        <h1 className="vyro-hero-title">
          Your day,
          <br />
          <span className="vyro-hero-accent">planned smarter.</span>
        </h1>
        <p className="vyro-hero-subtitle">
          Tasks, routes &amp; stops in one flow.
        </p>
      </div>
    </div>

  </div>

  <div className="vyro-hero-visual" aria-hidden="true" />
</div>
        <div className="vyro-search-row">
          <div className="vyro-search">
            <Search size={18} className="vyro-search-icon" />
            <input
              type="text"
              className="vyro-search-input"
              placeholder="Search anything in your city..."
              aria-label="Search anything in your city"
              readOnly
            />
            <button type="button" className="vyro-search-mic" aria-label="Voice search">
              <Mic size={18} />
            </button>
          </div>
        </div>
      </section>
{/* SECTION 2 */}
<section className="vyro-section vyro-actions-section">
  <div
    className="vyro-section-heading"
    data-aos="fade-up"
    data-aos-duration="700"
  >
    <h2 className="vyro-section-title">
      <span className="vyro-title-mark" />
      What do you want to do in Lagos?
    </h2>
    <button type="button" className="vyro-see-all">
      See all <ArrowRight size={14} />
    </button>
  </div>

  <div className="vyro-action-cards">
    {actionCards.map((card, index) => {
      const Icon = card.icon
      const isActive = activeCard === card.id
      return (
        <button
          key={card.id}
          type="button"
          className={`vyro-action-card ${isActive ? "vyro-action-card-active" : ""}`}
          onClick={() => setActiveCard(card.id)}
          data-aos="fade-up"
          data-aos-duration="700"
          data-aos-delay={index * 100}
        >
          <span className="vyro-action-icon">
            <Icon size={20} />
          </span>
          <strong className="vyro-action-title">{card.title}</strong>
          <span className="vyro-action-desc">{card.description}</span>
          {isActive && (
            <span className="vyro-action-arrow">
              <ArrowUpRight size={14} />
            </span>
          )}
        </button>
      )
    })}
  </div>
</section>
     

      {/* SECTION 3 */}
      <section className="vyro-section vyro-quickbar-section">
        <div className="vyro-quickbar">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <button
                key={action.id}
                type="button"
                className={`vyro-quick-action ${action.highlight ? "vyro-quick-action-highlight" : ""}`}
              >
                <span className="vyro-quick-icon">
                  <Icon size={18} />
                </span>
                <span className="vyro-quick-label">{action.label}</span>
              </button>
            )
          })}
        </div>
      </section>

      {/* SECTION 4 */}
      <section className="vyro-section vyro-map-section">
        <div className="vyro-section-heading">
          <h2 className="vyro-section-title">
            <span className="vyro-title-mark" />
            Your city, in context
          </h2>
          <span className="vyro-live-indicator">
            <span className="vyro-live-dot" /> Live
          </span>
        </div>

        <div className="vyro-map-card">
          <div className="vyro-map-canvas" aria-label="City map">
            <div className="vyro-map-pin vyro-map-pin-main">
              <MapPin size={18} />
            </div>
          </div>

          <button type="button" className="vyro-map-location-btn">
            <MapPin size={14} />
            {cityLabel}
            <ChevronDown size={14} />
          </button>

          <div className="vyro-map-controls">
            <button type="button" className="vyro-map-control" aria-label="Recenter">
              <Navigation size={16} />
            </button>
            <button type="button" className="vyro-map-control" aria-label="Zoom in">
              <Plus size={16} />
            </button>
            <button type="button" className="vyro-map-control" aria-label="Zoom out">
              <ArrowLeftRight size={14} />
            </button>
            <button type="button" className="vyro-map-control" aria-label="Map layers">
              <Layers size={16} />
            </button>
          </div>

          <div className="vyro-map-pois" aria-hidden="true">
            <span className="vyro-map-poi"><UtensilsCrossed size={14} /></span>
            <span className="vyro-map-poi"><ShoppingBag size={14} /></span>
            <span className="vyro-map-poi"><Store size={14} /></span>
            <span className="vyro-map-poi"><Fuel size={14} /></span>
            <span className="vyro-map-poi"><Home size={14} /></span>
          </div>
        </div>
      </section>

      {/* SECTION 5 */}
      <section className="vyro-section vyro-dayflow-section">
        <div className="vyro-section-heading">
          <h2 className="vyro-section-title">
            <span className="vyro-title-mark" />
            Your VyRo DayFlow
          </h2>
          <button type="button" className="vyro-see-all">
            View plan <ArrowRight size={14} />
          </button>
        </div>

        <div className="vyro-dayflow-card">
          <div className="vyro-dayflow-progress">
            <div className="vyro-dayflow-ring">
              <span className="vyro-dayflow-count">3/5</span>
            </div>
            <span className="vyro-dayflow-label">Tasks Today</span>
          </div>

          <div className="vyro-dayflow-list">
            {dayFlowTasks.map((task) => (
              <button
                key={task.id}
                type="button"
                className={`vyro-dayflow-task ${task.completed ? "vyro-dayflow-task-done" : ""}`}
              >
                <span className="vyro-dayflow-check">
                  {task.completed ? <span className="vyro-dayflow-check-fill" /> : <span className="vyro-dayflow-check-empty" />}
                </span>
                <span className="vyro-dayflow-task-title">{task.title}</span>
                <span className="vyro-dayflow-task-distance">{task.distance}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 */}
      <section className="vyro-section vyro-discover-section">
        <div className="vyro-section-heading">
          <h2 className="vyro-section-title">
            <span className="vyro-title-mark" />
            Discover &amp; explore Lagos
          </h2>
          <button type="button" className="vyro-see-all">
            Explore <ArrowRight size={14} />
          </button>
        </div>

        <div className="vyro-discover-tabs">
          {discoverTabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                type="button"
                className={`vyro-discover-tab ${tab.active ? "vyro-discover-tab-active" : ""}`}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="vyro-discover-cards">
          {discoverCards.map((card) => (
            <button
              key={card.id}
              type="button"
              className="vyro-discover-card"
            >
              <div className="vyro-discover-card-media">
                {card.badge && <span className="vyro-discover-badge">{card.badge}</span>}
                <span className="vyro-discover-bookmark">
                  <Bookmark size={14} />
                </span>
              </div>
              <div className="vyro-discover-card-body">
                <strong>{card.title}</strong>
                <span>{card.meta}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 7 */}
      <section className="vyro-section vyro-activity-section">
        <div className="vyro-section-heading">
          <h2 className="vyro-section-title">
            <span className="vyro-title-mark" />
            Your city activity
          </h2>
          <button type="button" className="vyro-see-all">
            View all <ArrowRight size={14} />
          </button>
        </div>

        <div className="vyro-activity-card">
          <div className="vyro-activity-main">
            <div className="vyro-activity-bars" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div>
              <strong>This week in Lagos</strong>
              <p>You&apos;ve been active in your city.</p>
            </div>
          </div>

          <div className="vyro-activity-stats">
            <div className="vyro-activity-stat">
              <span className="vyro-stat-icon"><MapPin size={16} /></span>
              <strong>8</strong>
              <small>Places</small>
            </div>
            <div className="vyro-activity-stat">
              <span className="vyro-stat-icon"><Route size={16} /></span>
              <strong>24.6 km</strong>
              <small>Traveled</small>
            </div>
            <div className="vyro-activity-stat">
              <span className="vyro-stat-icon"><Clock3 size={16} /></span>
              <strong>5</strong>
              <small>Tasks</small>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 */}
      <section className="vyro-section vyro-saved-section">
        <div className="vyro-section-heading">
          <h2 className="vyro-section-title">
            <span className="vyro-title-mark" />
            Saved places &amp; destinations
          </h2>
          <button type="button" className="vyro-see-all">
            View saved <ArrowRight size={14} />
          </button>
        </div>

        <div className="vyro-saved-grid">
          {savedDestinations.map((place) => {
            const Icon = place.icon
            return (
              <button
                key={place.id}
                type="button"
                className="vyro-saved-card"
              >
                <span className="vyro-saved-icon">
                  <Icon size={18} />
                </span>
                <strong>{place.label}</strong>
                <small>{place.sublabel}</small>
              </button>
            )
          })}
        </div>
      </section>

      {/* SECTION 9 */}
      <nav className="vyro-bottom-nav" aria-label="Primary navigation">
        <button type="button" className="vyro-nav-item vyro-nav-item-active">
          <Home size={20} />
          <span>Home</span>
        </button>

        <button type="button" className="vyro-nav-item">
          <Compass size={20} />
          <span>Explore</span>
        </button>

        <button type="button" className="vyro-nav-center-btn" aria-label="Add task">
          <Plus size={24} />
        </button>

        <button type="button" className="vyro-nav-item">
          <Map size={20} />
          <span>Map</span>
        </button>

        <button type="button" className="vyro-nav-item">
          <User size={20} />
          <span>Profile</span>
        </button>
      </nav>
    </div>
  )
}