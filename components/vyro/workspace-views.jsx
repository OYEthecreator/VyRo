import { useState } from "react"
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Bookmark,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  Clock3,
  Compass,
  Database,
  MapPin,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
  Wrench,
} from "lucide-react"
import { activeRequests, futureModules, notifications, places, providers } from "@/lib/vyro-mock-data"

export function RequestsView({ onOpenRequest, onAsk }) {
  const [filter, setFilter] = useState("All requests")
  const filters = ["All requests", "In progress", "Completed"]
  return <div className="page-stack"><div className="screen-intro"><p className="eyebrow">EVERY NEED, A WAY FORWARD</p><h1 className="page-title">Your requests<span className="title-period">.</span></h1><p className="page-subtitle">Follow each step, from first question to a job well done.</p></div><div className="filter-tabs">{filters.map((item) => <button type="button" key={item} onClick={() => setFilter(item)} className={filter === item ? "filter-tab active-filter" : "filter-tab"}>{item}</button>)}</div>{filter !== "Completed" ? <div className="request-list">{activeRequests.map((request) => <button className="request-list-card" type="button" key={request.id} onClick={() => onOpenRequest(request)}><span className="request-card-icon"><Wrench size={19} /></span><span className="request-list-content"><span className="eyebrow">{request.id} <span className="separator-dot">·</span> {request.category}</span><strong>{request.title}</strong><small><MapPin size={13} />{request.location}<span className="separator-dot">·</span>{request.updated}</small><span className="request-list-status"><span className="status-dot" />{request.status}</span></span><span className="request-list-responses">{request.providerCount}<small>responses</small></span><ChevronRight size={16} /></button>)}</div> : <div className="surface-card empty-state"><span className="empty-state-icon"><ClipboardList size={21} /></span><p className="eyebrow">A FRESH START</p><h2>No completed requests yet</h2><p>After a service is finished, you can confirm the outcome and leave a review here.</p><button type="button" className="secondary-button" onClick={onAsk}>Tell CityVerse what you need <ArrowRight size={14} /></button></div>}<div className="demo-note"><ShieldCheck size={14} /> Request status is sample data. No providers have been contacted.</div></div>
}

export function SavedView({ location, savedProviderIds = [], savedPlaceIds = [], onTogglePlace, onToggleSave, onOpenProvider, onToast }) {
  const [active, setActive] = useState("People")
  const savedProviders = providers.filter((provider) => savedProviderIds.includes(provider.id)).map((provider) => ({ ...provider, location: `${location.neighbourhood}, ${location.city}` }))
  const savedPlaces = places.filter((place) => savedPlaceIds.includes(place.id)).map((place, index) => ({ ...place, neighborhood: location.neighbourhood, distance: `${((index + 1) * 0.8).toFixed(1)} km` }))
  const visiblePlaces = active === "Businesses" ? savedPlaces.filter((place) => place.icon !== "leaf") : savedPlaces
  const tabs = ["People", "Places", "Businesses"]
  return <div className="page-stack"><div className="screen-intro"><p className="eyebrow">KEEP THE GOOD ONES CLOSE</p><h1 className="page-title">Saved for later<span className="title-period">.</span></h1><p className="page-subtitle">People, places and local finds you want to come back to.</p></div><div className="filter-tabs">{tabs.map((item) => <button type="button" key={item} onClick={() => setActive(item)} className={active === item ? "filter-tab active-filter" : "filter-tab"}>{item}</button>)}</div>{active === "People" ? <div className="explore-provider-list">{savedProviders.length ? savedProviders.map((provider) => <div className="explore-provider-row" key={provider.id}><button type="button" className="provider-row-open" onClick={() => onOpenProvider(provider)}><span className="provider-avatar provider-avatar-small">{provider.photo ? <img src={provider.photo} alt="" /> : provider.initials}</span><span className="explore-provider-main"><strong>{provider.name}<BadgeCheck size={14} /></strong><small>{provider.specialty} <span className="separator-dot">·</span> {provider.location}</small></span></button><span className="explore-provider-trust"><span>{provider.completed}</span><small>completed requests</small></span><button type="button" className="quiet-icon-button" aria-label={`Remove ${provider.name} from saved`} onClick={() => onToggleSave(provider)}><Bookmark size={15} fill="currentColor" /></button></div>) : <div className="saved-empty"><Bookmark size={18} /><strong>No saved providers yet</strong><small>Save a trusted local provider to find them here.</small><button type="button" className="secondary-button" onClick={() => onToast("Explore providers around your neighbourhood.")}>Explore your city <ArrowRight size={14} /></button></div>}</div> : active === "Places" || active === "Businesses" ? <div className="explore-provider-list">{visiblePlaces.length ? visiblePlaces.map((place) => <div className="saved-place-row" key={place.id}><span className="category-icon"><MapPin size={17} /></span><span><strong>{place.name}</strong><small>{place.type} <span className="separator-dot">·</span> {place.neighborhood}</small></span><button type="button" className="quiet-icon-button" aria-label={`Remove ${place.name} from saved`} onClick={() => onTogglePlace(place)}><Bookmark size={15} fill="currentColor" /></button></div>) : <div className="saved-empty"><Bookmark size={18} /><strong>{active === "Businesses" ? "No saved businesses yet" : "No saved places yet"}</strong><small>Save places you want to come back to.</small><button type="button" className="secondary-button" onClick={() => onToast("Explore local places around your neighbourhood.")}>Explore your city <ArrowRight size={14} /></button></div>}</div> : <div className="surface-card empty-state compact-empty"><span className="empty-state-icon"><Bookmark size={19} /></span><h2>Save a business to find it here.</h2><p>Keep trusted places handy for next time.</p><button type="button" className="secondary-button" onClick={() => onToast("Explore local businesses around you.")}>Explore your city <ArrowRight size={14} /></button></div>}<p className="demo-note"><Check size={13} /> Saved providers update immediately and remain demo data.</p></div>
}

export function NotificationsView({ onToast }) {
  const [items, setItems] = useState(notifications)
  const markAllRead = () => setItems((current) => current.map((item) => ({ ...item, unread: false })))
  return <div className="page-stack"><div className="screen-intro"><p className="eyebrow">A HELPFUL HEADS-UP</p><h1 className="page-title">Notifications<span className="title-period">.</span></h1><p className="page-subtitle">The little updates that help everything move along.</p></div><div className="notification-heading"><span>{items.filter((item) => item.unread).length} unread</span><button type="button" className="text-action" onClick={markAllRead}>Mark all as read <Check size={14} /></button></div><div className="notification-list">{items.map((item) => <button type="button" className={`notification-card ${item.unread ? "notification-unread" : ""}`} key={item.id} onClick={() => { setItems((current) => current.map((notification) => notification.id === item.id ? { ...notification, unread: false } : notification)); onToast("This notification is part of the CityVerse demo.") }}><span className="notification-icon">{item.type === "message" ? <MessageCircle size={16} /> : item.type === "quote" ? <ClipboardList size={16} /> : <Clock3 size={16} />}</span><span className="notification-copy"><strong>{item.title}</strong><small>{item.detail}</small><span>{item.time}</span></span>{item.unread && <span className="notification-unread-dot" />}</button>)}</div><p className="demo-note"><Check size={13} /> Notification links are simulated in this demo.</p></div>
}


export function SettingsView({ location, onToast, onLocation }) {
  const [locationSharing, setLocationSharing] = useState(true)
  const [requestUpdates, setRequestUpdates] = useState(true)
  const [localDiscoveries, setLocalDiscoveries] = useState(false)
  return <div className="page-stack"><div className="screen-intro"><p className="eyebrow">YOUR PREFERENCES, YOURS TO CHANGE</p><h1 className="page-title">Account & settings<span className="title-period">.</span></h1><p className="page-subtitle">Fine-tune how CityVerse shows up for you.</p></div><section className="surface-card setting-group"><p className="eyebrow">LOCATION</p><button type="button" className="setting-row" onClick={onLocation}><span><MapPin size={16} />Current area<small>{location.neighbourhood}, {location.city}</small></span><span className="text-action">Change <ChevronRight size={14} /></span></button><ToggleRow title="Use my selected area" detail="Personalize nearby recommendations to your chosen neighbourhood." checked={locationSharing} onChange={() => setLocationSharing((value) => !value)} /></section><section className="surface-card setting-group"><p className="eyebrow">NOTIFICATIONS</p><ToggleRow title="Request updates" detail="Messages, quotes and appointment reminders." checked={requestUpdates} onChange={() => setRequestUpdates((value) => !value)} /><ToggleRow title="Local discoveries" detail="Occasional updates about businesses and places nearby." checked={localDiscoveries} onChange={() => setLocalDiscoveries((value) => !value)} /></section><section className="surface-card setting-group"><p className="eyebrow">PRIVACY & DATA</p><button type="button" className="setting-row" onClick={() => onToast("Your privacy controls are a frontend simulation.")}><span><ShieldCheck size={16} />Privacy controls<small>Review your saved preferences</small></span><ChevronRight size={14} /></button><button type="button" className="setting-row" onClick={() => onToast("You can manage demo data in the final product.")}><span><Database size={16} />Data & account controls<small>Understand how your information is used</small></span><ChevronRight size={14} /></button></section><p className="demo-note"><Check size={13} /> Changes are temporary and stored only in this demo session.</p></div>
}

function ToggleRow({ title, detail, checked, onChange }) {
  return <div className="setting-row toggle-setting"><span>{title}<small>{detail}</small></span><button className={`toggle-switch ${checked ? "toggle-on" : ""}`} type="button" role="switch" aria-checked={checked} aria-label={title} onClick={onChange}><span /></button></div>
}

export function FutureView({ module, onBack, onToast }) {
  return <div className="future-view-wrap"><section className="surface-card future-view"><span className="future-view-icon"><Compass size={23} /></span><p className="eyebrow">A NEW PART OF YOUR CITY, SOON</p><h1>{module?.name || "Coming soon"}</h1><p>{module?.description || "CityVerse is growing to bring more of your local world together."}</p><span className="coming-soon-tag">COMING SOON</span><div className="future-preview"><span className="future-preview-line" /><span className="future-preview-line short" /><span className="future-preview-line" /></div><div className="future-actions"><button type="button" className="secondary-button" onClick={onBack}>Back to CityVerse</button><button type="button" className="primary-button" onClick={() => onToast(`We’ll let you know when ${module?.name || "this feature"} arrives.`)}>Keep me posted <ArrowRight size={14} /></button></div></section><div className="future-module-list">{futureModules.map((item) => <span className={module?.name === item.name ? "future-module-active" : ""} key={item.name}>{item.name}</span>)}</div></div>
}
