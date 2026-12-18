"use client"
import { useEffect, useMemo, useState } from "react"
import {
  ArrowRight,
  Bell,
  Bookmark,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  Compass,
  Home,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UserRound,
  UsersRound,
  UtensilsCrossed,
  X,
} from "lucide-react"
import { activeRequests, futureModules, locations, notifications, places } from "@/lib/vyro-mock-data"
import { findMockMatches, understandNeed } from "@/lib/vyro-service"
import { ExploreView } from "@/components/vyro/explore-view"
import { MessagesView } from "@/components/vyro/messages-view"
import { ProviderDashboard } from "@/components/vyro/provider-dashboard"
import  ProviderOnboarding  from "@/components/vyro/provider-onboarding"
import { PublicExperience } from "@/components/vyro/public-experience"
import { RequestFlow } from "@/components/vyro/request-flow"
import { UserHome } from "@/components/vyro/user-home"
import { FutureView, NotificationsVie, RequestsView, SavedView, SettingsView } from "@/components/vyro/workspace-views"

const userNavigation = [
  { id: "home", label: "Home", icon: Home },
  { id: "explore", label: "Explore", icon: Compass },
  { id: "requests", label: "Requests", icon: ClipboardList, count: "1" },
  { id: "saved", label: "Saved", icon: Bookmark },
  { id: "messages", label: "Messages", icon: MessageCircle, count: "1" },
]

const providerNavigation = [
  { id: "provider-home", label: "Dashboard", icon: Home },
  { id: "opportunities", label: "Opportunities", icon: BriefcaseBusiness, count: "3" },
  { id: "provider-jobs", label: "Jobs", icon: ClipboardList },
  { id: "messages", label: "Messages", icon: MessageCircle, count: "1" },
  { id: "provider-profile", label: "Reputation", icon: ShieldCheck },
]

const futureIcons = { Marketplace: ShoppingBag, Events: CalendarDays, Opportunities: BriefcaseBusiness, Housing: Home, Community: UsersRound }

function Brand({ onClick }) {
  return <button type="button" className="brand-lockup" onClick={onClick} aria-label="CityVerse home"><span className="brand-mark">CV</span><span className="brand-wordmark">vyro<small>YOUR CITY, CONNECTED</small></span></button>
}

function LocationModal({ current, onClose, onSelect }) {
  const [country, setCountry] = useState(current.country)
  const [city, setCity] = useState(current.city)
  const [neighborhood, setNeighborhood] = useState(current.neighbourhood)
  const neighborhoods = locations.filter((item) => item.city === city && item.country === country).map((item) => item.neighbourhood)
  const countries = [...new Set(locations.map((item) => item.country))]
  const cities = [...new Set(locations.filter((item) => item.country === country).map((item) => item.city))]
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }} onKeyDown={(event) => { if (event.key === "Escape") onClose() }}><section className="location-modal" role="dialog" aria-modal="true" aria-labelledby="location-modal-title"><header className="modal-header"><div><p className="eyebrow">YOUR AREA, YOUR CHOICE</p><h2 id="location-modal-title">Change your location</h2><p>We use your selected area to make local suggestions more useful.</p></div><button type="button" className="quiet-icon-button" aria-label="Close location selector" onClick={onClose}><X size={17} /></button></header><form className="location-form" onSubmit={(event) => { event.preventDefault(); onSelect({ country, city, neighbourhood: neighborhood }) }}><label htmlFor="location-country">Country</label><select id="location-country" value={country} onChange={(event) => { const nextCountry = event.target.value; const nextLocation = locations.find((item) => item.country === nextCountry); setCountry(nextCountry); setCity(nextLocation.city); setNeighborhood(nextLocation.neighbourhood) }}>{countries.map((item) => <option key={item}>{item}</option>)}</select><label htmlFor="location-city">City</label><select id="location-city" value={city} onChange={(event) => { setCity(event.target.value); setNeighborhood(locations.find((item) => item.city === event.target.value)?.neighbourhood || "") }}>{cities.map((item) => <option key={item}>{item}</option>)}</select><label htmlFor="location-neighborhood">Neighbourhood</label><select id="location-neighborhood" value={neighborhood} onChange={(event) => setNeighborhood(event.target.value)}>{neighborhoods.map((item) => <option key={item}>{item}</option>)}</select><p className="eyebrow">SAVED PLACES</p><div className="location-saved-places">{locations.filter((item) => item.country === country && item.city === city).slice(0, 2).map((item, index) => <button type="button" key={item.neighbourhood} onClick={() => setNeighborhood(item.neighbourhood)}>{index === 0 ? <Home size={13} /> : <BriefcaseBusiness size={13} />}{index === 0 ? "Home" : "Work"}</button>)}</div><button type="submit" className="primary-button">Use this area <Check size={14} /></button></form></section></div>
}

function Sidebar({ mode, activePage, onNavigate, onModeChange, onLocation, location }) {
  const nav = mode === "user" ? userNavigation : providerNavigation
  return <aside className="desktop-sidebar"><Brand onClick={() => onNavigate(mode === "user" ? "home" : "provider-home")} /><button type="button" className="sidebar-location" onClick={onLocation}><span className="sidebar-location-icon"><MapPin size={16} /></span><span><strong>{location.neighbourhood}, {location.city}</strong><small>Your current area</small></span><ChevronDown size={14} /></button><span className="sidebar-label">{mode === "user" ? "YOUR VyRo" : "YOUR WORKSPACE"}</span><nav className="sidebar-nav" aria-label="Main navigation">{nav.map((item) => { const Icon = item.icon; const active = activePage === item.id || (item.id === "requests" && activePage === "request-flow") || (item.id === "opportunities" && ["opportunity", "provider-quote"].includes(activePage)) || (item.id === "provider-home" && activePage === "provider-onboarding") || (item.id === "provider-jobs" && activePage === "provider-job-screen") || (item.id === "provider-profile" && activePage === "provider-profile-screen"); return <button type="button" key={item.id} className={`sidebar-link ${active ? "sidebar-link-active" : ""}`} onClick={() => onNavigate(item.id)} aria-current={active ? "page" : undefined}><Icon size={17} /><span>{item.label}</span>{item.count && <span className="sidebar-counter">{item.count}</span>}</button> })}</nav><div className="sidebar-divider" /><span className="sidebar-label">DISCOVER</span><nav className="sidebar-nav" aria-label="More from your city">{[{ id: "Marketplace", icon: ShoppingBag }, { id: "Events", icon: CalendarDays }].map(({ id, icon: Icon }) => <button type="button" className="sidebar-link sidebar-future-link" key={id} onClick={() => onNavigate(`future:${id}`)}><Icon size={16} /><span>{id}</span><span className="coming-soon-mini">SOON</span></button>)}</nav><div className="sidebar-bottom">{mode === "user" ? <div className="provider-switch-card"><p>Do you offer local services?</p><button type="button" onClick={() => onModeChange("onboarding")}>Become a provider <ArrowRight size={13} /></button></div> : <div className="provider-switch-card"><p>Looking for something in town?</p><button type="button" onClick={() => onModeChange("user")}>Switch to user mode <ArrowRight size={13} /></button></div>}<button type="button" className="profile-mini" onClick={() => onNavigate(mode === "user" ? "profile" : "provider-profile-screen")}><span className="user-monogram">{mode === "user" ? "AO" : "AP"}</span><span className="profile-mini-copy"><strong>{mode === "user" ? "Amara Okafor" : "Ade Plumbing"}</strong><small>{mode === "user" ? "Personal account" : "Verified provider"}</small></span><MoreHorizontal size={16} /></button></div></aside>
}

function MobileNavigation({ mode, activePage, onNavigate }) {
  const nav = mode === "user" ? [userNavigation[0], userNavigation[1], userNavigation[2], userNavigation[4], { id: "profile", label: "Profile", icon: UserRound }] : [providerNavigation[0], providerNavigation[1], providerNavigation[2], providerNavigation[3], providerNavigation[4]]
  return <nav className="mobile-bottom-nav" aria-label="Mobile navigation">{nav.map((item) => { const Icon = item.icon; const active = activePage === item.id || (item.id === "requests" && activePage === "request-flow") || (item.id === "opportunities" && ["opportunity", "provider-quote"].includes(activePage)) || (item.id === "provider-jobs" && activePage === "provider-job-screen") || (item.id === "provider-profile" && activePage === "provider-profile-screen"); return <button type="button" key={item.id} className={`mobile-nav-item ${active ? "mobile-nav-active" : ""}`} aria-current={active ? "page" : undefined} onClick={() => onNavigate(item.id)}><Icon size={18} /><span>{item.label}</span></button> })}</nav>
}

export default function VyRoApp() {
  const [mode, setMode] = useState("guest")
  const [page, setPage] = useState("home")
  const [profileReturnPage, setProfileReturnPage] = useState("home")
  const [quoteReturnStep, setQuoteReturnStep] = useState("results")
  const [savedProviderIds, setSavedProviderIds] = useState(["ade-plumbing", "tunde-homecare"])
  const [savedPlaceIds, setSavedPlaceIds] = useState(places.filter((place) => place.saved).map((place) => place.id))
  const [location, setLocation] = useState(locations[0])
  const [locationOpen, setLocationOpen] = useState(false)
  const [requestText, setRequestText] = useState(activeRequests[0].title)
  const [understanding, setUnderstanding] = useState(null)
  const [matches, setMatches] = useState([])
  const [flowStep, setFlowStep] = useState("results")
  const [selectedProvider, setSelectedProvider] = useState(null)
  const [booking, setBooking] = useState(null)
  const [opportunity, setOpportunity] = useState(null)
  const [providerScreen, setProviderScreen] = useState("dashboard")
  const [futureModule, setFutureModule] = useState(null)
  const [toast, setToast] = useState("")
  const [unread, setUnread] = useState(notifications.filter((item) => item.unread).length)
  const currentNav = useMemo(() => (mode === "user" ? userNavigation : providerNavigation).find((item) => item.id === page), [mode, page])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(""), 3300)
    return () => window.clearTimeout(timer)
  }, [toast])

  if (mode === "guest") return <><PublicExperience onComplete={(selectedRole, selectedLocation) => { setLocation(selectedLocation); setMode(selectedRole); setPage(selectedRole === "provider" ? "provider-onboarding" : "home"); setProviderScreen("dashboard") }} onToast={setToast} />{toast && <div role="status" className="toast-message public-toast"><Check size={15} />{toast}</div>}</>

  const navigate = (target) => {
    if (target === "opportunities") { setMode("provider"); setProviderScreen("opportunities"); setPage("opportunities"); return }
    if (target === "provider-jobs") { setMode("provider"); setPage("provider-job-screen"); return }
    if (target === "provider-profile") { setMode("provider"); setPage("provider-profile-screen"); return }
    if (target === "provider-home") { setMode("provider"); setProviderScreen("dashboard"); setPage("provider-home"); return }
    if (target === "request-flow") { setMode("user"); setPage("request-flow"); return }
    if (target === "profile" || target === "settings" || target === "home" || target === "explore" || target === "requests" || target === "saved" || target === "messages" || target === "notifications") { setPage(target); return }
    if (target.startsWith("future:")) { setFutureModule(futureModules.find((item) => item.name === target.split(":")[1]) || null); setPage("future"); return }
  }

  const startRequest = async (eventOrText) => {
    const value = typeof eventOrText === "string" ? eventOrText : new FormData(eventOrText.currentTarget).get("need")
    if (typeof eventOrText !== "string") eventOrText.preventDefault()
    const clean = String(value || "").trim()
    if (!clean) { setToast("Tell us a little about what you need first."); document.getElementById("need-description")?.focus(); return }
    setMode("user")
    setRequestText(clean)
    setUnderstanding(null)
    setPage("request-flow")
    setFlowStep("understanding")
    const result = await understandNeed(clean)
    setUnderstanding(result)
    setFlowStep("matching")
    const foundMatches = await findMockMatches()
    setMatches(foundMatches)
    setFlowStep("results")
  }

  const openProfile = (provider) => { setProfileReturnPage(page); setSelectedProvider({ ...provider, location: `${location.neighbourhood}, ${location.city}`, quote: provider.estimates?.[location.country] || provider.quote }); setMode("user"); setPage("request-flow"); setFlowStep("profile") }
  const openQuote = (provider) => { setQuoteReturnStep(page === "request-flow" && flowStep === "profile" ? "profile" : "results"); setSelectedProvider(provider); setPage("request-flow"); setFlowStep("quotes") }
  const returnFromProfile = () => { setPage(profileReturnPage); setFlowStep(profileReturnPage === "request-flow" ? "results" : flowStep) }
  const toggleSavedProvider = (provider) => { setSavedProviderIds((current) => current.includes(provider.id) ? current.filter((id) => id !== provider.id) : [...current, provider.id]); setToast(`${provider.name} ${savedProviderIds.includes(provider.id) ? "removed from" : "added to"} saved items.`) }
  const toggleSavedPlace = (place) => { setSavedPlaceIds((current) => current.includes(place.id) ? current.filter((id) => id !== place.id) : [...current, place.id]); setToast(`${place.name} ${savedPlaceIds.includes(place.id) ? "removed from" : "added to"} saved places.`) }
  const chooseProvider = (provider) => { setSelectedProvider(provider); setFlowStep("booking") }
  const confirmBooking = (details) => { setBooking(details); setFlowStep("confirmed") }
  const openExistingRequest = () => { setMode("user"); setPage("request-flow"); setFlowStep("tracking") }
  const switchMode = (target) => {
    if (target === "onboarding") { setMode("user"); setPage("provider-onboarding"); return }
    if (target === "provider") { setMode("provider"); setPage("provider-home"); setProviderScreen("dashboard"); return }
    setMode("user")
    setPage("home")
  }
  const completeOnboarding = () => { setMode("provider"); setPage("provider-home"); setProviderScreen("dashboard"); setToast("Welcome to your VyRo provider workspace.") }
  const openOpportunity = (item) => { setOpportunity(item); setProviderScreen("opportunity"); setMode("provider"); setPage("opportunity") }
  const handleProviderScreen = (screen) => { setProviderScreen(screen); setMode("provider"); setPage(screen === "profile" ? "provider-profile-screen" : "provider-home") }
  const handleProviderQuoteSent = (price) => { setToast(`Estimate preview ready · ${price}`); setProviderScreen("dashboard"); setPage("provider-home") }
  const savedLocation = (value) => { setLocation(value); setLocationOpen(false); setToast(`Your area is now ${value.neighbourhood}, ${value.city}.`) }
  const showProviderScreen = page === "provider-home" || page === "opportunity" || page === "provider-quote" || page === "provider-job-screen" || page === "provider-profile-screen" || page === "opportunities"
  const providerSubscreen = page === "opportunity" ? "opportunity" : page === "provider-quote" ? "quote" : page === "provider-job-screen" ? "jobs" : page === "provider-profile-screen" ? "profile" : providerScreen

  let body
  if (page === "home") body = <UserHome location={location} onAsk={startRequest} onSearch={startRequest} onExplore={() => navigate("explore")} onOpenRequest={openExistingRequest} onLocation={() => setLocationOpen(true)} />
  else if (page === "explore") body = <ExploreView location={location} savedPlaceIds={savedPlaceIds} onTogglePlace={toggleSavedPlace} onOpenProvider={openProfile} onLocation={() => setLocationOpen(true)} onToast={setToast} />
  else if (page === "requests") body = <RequestsView onOpenRequest={openExistingRequest} onAsk={() => navigate("home")} />
  else if (page === "request-flow") body = <RequestFlow step={flowStep} requestText={requestText} understanding={understanding} matches={matches} selectedProvider={selectedProvider} booking={booking} location={location} savedProviderIds={savedProviderIds} onSaveProvider={toggleSavedProvider} onBack={returnFromProfile} onQuotesBack={() => setFlowStep(quoteReturnStep)} onOpenProfile={openProfile} onQuote={openQuote} onMessage={(provider) => { setPage("messages"); setToast(`Conversation with ${provider.name} opened in the demo.`) }} onBook={(provider) => { setSelectedProvider(provider); setFlowStep("booking") }} onConfirmBooking={confirmBooking} onDone={() => navigate("home")} onReview={() => { setFlowStep("tracking"); setToast("Your request is ready to follow.") }} onStepChange={setFlowStep} onToast={setToast} />
  else if (page === "messages") body = <MessagesView onToast={setToast} />
  else if (page === "saved") body = <SavedView location={location} savedProviderIds={savedProviderIds} savedPlaceIds={savedPlaceIds} onTogglePlace={toggleSavedPlace} onToggleSave={toggleSavedProvider} onOpenProvider={openProfile} onToast={setToast} />
  else if (page === "notifications") body = <NotificationsView onToast={(message) => { setUnread(0); setToast(message) }} />
  else if (page === "profile") body = <ProfileView location={location} onSettings={() => navigate("settings")} onProvider={() => switchMode("onboarding")} onSignOut={() => { setMode("guest"); setPage("home") }} />
  else if (page === "settings") body = <SettingsView location={location} onToast={setToast} onLocation={() => setLocationOpen(true)} />
  else if (page === "provider-onboarding") body = <ProviderOnboarding location={location} onBack={() => navigate("profile")} onComplete={completeOnboarding} onToast={setToast} />
  else if (showProviderScreen) body = <ProviderDashboard screen={providerSubscreen} location={location} opportunity={opportunity} onOpenOpportunity={openOpportunity} onBack={() => { setProviderScreen("dashboard"); setPage("provider-home") }} onRespond={() => setToast("You’re interested. Add a clear estimate to continue.")} onQuote={() => { setProviderScreen("quote"); setPage("provider-quote") }} onSentQuote={handleProviderQuoteSent} onToast={setToast} onScreen={handleProviderScreen} />
  else if (page === "future") body = <FutureView module={futureModule} onBack={() => navigate(mode === "provider" ? "provider-home" : "explore")} onToast={setToast} />

  const currentLabel = page === "request-flow" ? ({ results: "Your matches", profile: "Provider profile", quotes: "Compare estimates", booking: "Choose a time", confirmed: "Booking confirmed", tracking: "Request timeline", understanding: "Understanding your request", matching: "Finding providers" }[flowStep] || "Your request") : page === "provider-onboarding" ? "Provider setup" : page === "provider-quote" ? "Respond to opportunity" : page === "provider-job-screen" ? "Jobs & requests" : page === "provider-profile-screen" ? "Provider reputation" : page === "opportunity" ? "Opportunity details" : page === "future" ? futureModule?.name : currentNav?.label || "VyRo"
  const profileName = mode === "user" ? "Amara Okafor" : "Ade Plumbing Services"

  return <div className="VyRo-app"><Sidebar mode={mode} activePage={page} location={location} onNavigate={navigate} onModeChange={switchMode} onLocation={() => setLocationOpen(true)} /><main className="app-main"><header className="topbar"><button type="button" className="mobile-brand" onClick={() => navigate(mode === "user" ? "home" : "provider-home")}><span className="brand-mark">CV</span><strong>VyRo</strong></button><button type="button" className="topbar-location" onClick={() => setLocationOpen(true)}><MapPin size={13} />{location.neighbourhood}, {location.city}<ChevronDown size={12} /></button><div className="topbar-spacer" /><span className="topbar-label"><span className="status-dot" /> VyRo demo</span><button className="quiet-icon-button notification-trigger" type="button" aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`} onClick={() => { setPage("notifications"); setUnread(0) }}><Bell size={17} />{unread > 0 && <span />}</button><span className="topbar-divider" /><button className="topbar-profile" type="button" onClick={() => navigate(mode === "user" ? "profile" : "provider-profile-screen")}><span className="user-monogram">{mode === "user" ? "AO" : "AP"}</span><span><strong>{profileName}</strong><small>{mode === "user" ? "Personal account" : "Verified provider"}</small></span><ChevronDown size={14} /></button></header><div className="app-content" aria-label={currentLabel}>{body}</div></main><MobileNavigation mode={mode} activePage={page} onNavigate={navigate} />{locationOpen && <LocationModal current={location} onClose={() => setLocationOpen(false)} onSelect={savedLocation} />}{toast && <div role="status" className="toast-message"><Check size={15} />{toast}</div>}</div>
}
