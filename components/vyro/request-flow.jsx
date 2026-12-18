import { useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  CreditCard,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Star,
  UserRound,
  Wrench,
} from "lucide-react"
import { providers } from "@/lib/vyro-mock-data"

function ProviderAvatar({ provider, size = "large" }) {
  return <div className={`provider-avatar provider-avatar-${size}`} aria-hidden="true">{provider.photo ? <img src={provider.photo} alt="" /> : provider.initials}</div>
}

function ProviderCard({ provider, onOpen, onQuote, onSave, saved }) {
  return <article className="provider-card">
    <div className="provider-card-top">
      <ProviderAvatar provider={provider} />
      <div className="provider-identity">
        <h3>{provider.name}</h3>
        <p>{provider.specialty}</p>
        <span className="verified-line"><ShieldCheck size={13} /> Identity verified</span>
      </div>
      <button className={`quiet-icon-button save-provider ${saved ? "saved-provider" : ""}`} type="button" aria-label={`${saved ? "Remove" : "Save"} ${provider.name}`} aria-pressed={saved} onClick={() => onSave?.(provider)}><span aria-hidden="true">{saved ? "♥" : "♡"}</span></button>
    </div>
    <div className="provider-facts"><span><MapPin size={14} />{provider.location}</span><span><Clock3 size={14} />{provider.availability}</span></div>
    <div className="trust-row">
      <span className="trust-metric"><strong>{provider.completed}</strong><small>completed</small></span><span className="trust-divider" />
      <span className="trust-metric"><strong>{provider.responseRate}</strong><small>response rate</small></span><span className="trust-divider" />
      <span className="trust-metric"><strong>{provider.completionRate}</strong><small>completion</small></span>
      <span className="trust-review"><Star size={13} fill="currentColor" />{provider.rating}<small>({provider.reviews})</small></span>
    </div>
    <div className="match-note"><span className="match-check"><Check size={13} /></span><span><strong>Why this is a match</strong><small>{provider.reason}</small></span></div>
    <div className="provider-card-footer"><span className="quote-range">{provider.quote}<small>Indicative estimate</small></span><div><button type="button" className="secondary-button" onClick={() => onOpen(provider)}>View profile</button><button type="button" className="primary-button compact-button" onClick={() => onQuote(provider)}>Request quote <ArrowRight size={14} /></button></div></div>
  </article>
}

function ProfileView({ provider, onBack, onQuote, onMessage }) {
  return <div className="page-stack flow-page">
    <button className="back-link" type="button" onClick={onBack}><ArrowLeft size={15} /> Back to matches</button>
    <section className="profile-hero surface-card">
      <div className="profile-hero-main"><ProviderAvatar provider={provider} size="hero" /><div><span className="verified-line"><ShieldCheck size={14} /> Identity verified</span><h1 className="page-title profile-title">{provider.name}</h1><p className="page-subtitle">{provider.specialty} <span className="separator-dot">·</span> {provider.location}</p><div className="profile-rating"><Star size={14} fill="currentColor" /> <strong>{provider.rating}</strong><span>{provider.reviews} request-linked reviews</span></div></div></div>
      <div className="profile-metrics"><span><strong>{provider.completed}</strong><small>Completed requests</small></span><span><strong>{provider.responseRate}</strong><small>Response rate</small></span><span><strong>{provider.completionRate}</strong><small>Completion rate</small></span><span><strong>{provider.cancellationRate}</strong><small>Cancellation rate</small></span><span><strong>{provider.repeatCustomers}</strong><small>Repeat customers</small></span></div>
    </section>
    <div className="profile-detail-grid"><section className="surface-card profile-detail-card"><p className="eyebrow">ABOUT</p><h2>Good work, made straightforward.</h2><p>{provider.about}</p><p className="last-confirmed"><BadgeCheck size={14} /> Profile details last confirmed this month</p></section><section className="surface-card profile-detail-card"><p className="eyebrow">CAPABILITIES</p><h2>What they can help with</h2><div className="capability-list">{provider.capabilities.map((item) => <span key={item}><Check size={14} />{item}</span>)}</div><p className="profile-area"><MapPin size={14} /> Serving {provider.location} and nearby areas</p></section></div>
    <div className="profile-actions"><button className="secondary-button" type="button" onClick={() => onMessage(provider)}><MessageCircle size={15} /> Send a message</button><button className="primary-button" type="button" onClick={() => onQuote(provider)}>Request a quote <ArrowRight size={15} /></button></div>
  </div>
}

function QuoteView({ provider, providerOptions, onBack, onBook }) {
  const options = providerOptions || providers
  const [selected, setSelected] = useState(provider?.id || options[0].id)
  const quotes = options.slice(0, 2)
  const active = options.find((item) => item.id === selected) || provider || options[0]
  return <div className="page-stack flow-page">
    <button className="back-link" type="button" onClick={onBack}><ArrowLeft size={15} /> Back to providers</button>
    <div className="flow-heading"><p className="eyebrow">COMPARE WITH CONFIDENCE</p><h1 className="page-title">Thoughtful responses,<br />side by side.</h1><p className="page-subtitle">Review each provider&apos;s estimate, experience and availability.</p></div>
    <div className="quote-list">{quotes.map((item) => <button type="button" key={item.id} onClick={() => setSelected(item.id)} className={`quote-option ${selected === item.id ? "quote-option-selected" : ""}`} aria-pressed={selected === item.id}><span className="quote-select-icon">{selected === item.id && <Check size={13} />}</span><ProviderAvatar provider={item} size="small" /><span className="quote-provider-info"><strong>{item.name}</strong><small><ShieldCheck size={12} /> Verified <span className="separator-dot">·</span> {item.completed} completed</small></span><span className="quote-amount">{item.quote}<small>Estimate</small></span><ChevronRight size={16} /></button>)}</div>
    <section className="surface-card quote-scope"><p className="eyebrow">{active.name.toUpperCase()} · ESTIMATE DETAILS</p><h2>{active.quote}</h2><div className="quote-detail-row"><span>Scope</span><strong>Inspection, standard parts and tap repair</strong></div><div className="quote-detail-row"><span>Estimated time</span><strong>About 1–2 hours</strong></div><div className="quote-detail-row"><span>Availability</span><strong>{active.availability}</strong></div><div className="quote-detail-row"><span>Conditions</span><strong>Final estimate confirmed after inspection</strong></div><p className="quote-protection"><ShieldCheck size={14} /> You choose when you&apos;re ready. No commitment yet.</p></section>
    <button className="primary-button wide-button" type="button" onClick={() => onBook(active)}>Choose {active.name.split(" ")[0]} <ArrowRight size={15} /></button>
  </div>
}

function BookingView({ provider, onBack, onConfirm, location }) {
  const [date, setDate] = useState("Tomorrow, Nov 11")
  const [time, setTime] = useState("2:00 PM – 4:00 PM")
  return <div className="page-stack flow-page">
    <button className="back-link" type="button" onClick={onBack}><ArrowLeft size={15} /> Back to estimate</button>
    <div className="flow-heading"><p className="eyebrow">THE NEXT STEP, WHEN YOU&apos;RE READY</p><h1 className="page-title">Find a time<br />that works for you.</h1><p className="page-subtitle">Review the details before confirming this demo booking.</p></div>
    <section className="surface-card booking-summary"><div className="booking-provider"><ProviderAvatar provider={provider} size="small" /><span><strong>{provider.name}</strong><small><ShieldCheck size={12} /> Identity verified</small></span></div><div className="quote-detail-row"><span>Service</span><strong>Kitchen tap leak repair</strong></div><div className="quote-detail-row"><span>Estimate</span><strong>{provider.quote}</strong></div><div className="quote-detail-row"><span>Location</span><strong>{location.neighbourhood}, {location.city}</strong></div></section>
    <section className="surface-card booking-picker"><label htmlFor="booking-date">Choose a day</label><select id="booking-date" value={date} onChange={(event) => setDate(event.target.value)}><option>Tomorrow, Nov 11</option><option>Thursday, Nov 12</option><option>Friday, Nov 13</option></select><label htmlFor="booking-time">Available time</label><select id="booking-time" value={time} onChange={(event) => setTime(event.target.value)}><option>2:00 PM – 4:00 PM</option><option>4:00 PM – 6:00 PM</option><option>9:00 AM – 11:00 AM</option></select></section>
    <button className="primary-button wide-button" type="button" onClick={() => onConfirm({ date, time })}>Confirm booking <ArrowRight size={15} /></button>
  </div>
}

function TrackingView({ requestText, booking, provider, onBack, onReview, onComplete }) {
  const steps = ["Request submitted", "Providers responding", "Provider selected", "Scheduled", "In progress", "Completed"]
  const currentIndex = booking ? 3 : 1
  return <div className="page-stack flow-page">
    <button className="back-link" type="button" onClick={onBack}><ArrowLeft size={15} /> Back to home</button>
    <div className="flow-heading"><p className="eyebrow">REQUEST CV-2048 · {booking ? "SCHEDULED" : "IN PROGRESS"}</p><h1 className="page-title">A clear view<br />of what&apos;s next.</h1><p className="page-subtitle">{requestText}</p></div>
    <section className="surface-card tracking-card"><div className="tracking-status"><span className="status-indicator-large" /><span><strong>{booking ? `Scheduled with ${provider.name}` : "2 providers responding"}</strong><small>{booking ? `${booking.date} · ${booking.time}` : "Usually within 30 minutes"}</small></span><span className="tracking-updated">Updated just now</span></div><ol className="request-timeline">{steps.map((item, index) => <li className={index < currentIndex ? "timeline-complete" : index === currentIndex ? "timeline-current" : ""} key={item}><span className="timeline-marker">{index < currentIndex ? <Check size={12} /> : null}</span><span><strong>{item}</strong>{index === 0 && <small>Today, 10:18 AM</small>}{index === 1 && !booking && <small>2 providers are preparing a response</small>}{index === 3 && booking && <small>{booking.date} · {booking.time}</small>}</span></li>)}</ol><div className="tracking-actions">{booking ? <button type="button" className="primary-button" onClick={onComplete}>Simulate completed service <ArrowRight size={15} /></button> : <button type="button" className="secondary-button" onClick={onReview}><MessageCircle size={15} /> Review provider responses</button>}</div></section><div className="demo-callout"><ShieldCheck size={15} /> This request timeline uses demo data and doesn&apos;t contact real providers.</div>
  </div>
}

function ConfirmedView({ date, time, provider, location, onDone, onReview }) {
  return <div className="confirmation-wrap"><span className="confirmation-mark"><CheckCircle2 size={28} /></span><p className="eyebrow">BOOKING CONFIRMED · DEMO</p><h1>You&apos;re all set,<br />Amara.</h1><p className="confirmation-copy">{provider.name} is scheduled for {date} at {time}.</p><div className="surface-card confirmation-detail"><span><UserRound size={16} /> {provider.name}</span><span><Clock3 size={16} /> {date} · {time}</span><span><MapPin size={16} /> {location.neighbourhood}, {location.city}</span><span><CreditCard size={16} /> {provider.quote} estimated</span></div><div className="confirmation-actions"><button className="secondary-button" type="button" onClick={onDone}>Back to home</button><button className="primary-button" type="button" onClick={onReview}>View request <ArrowRight size={15} /></button></div><p className="demo-note"><Check size={13} /> No real booking has been made. This is a vyro prototype.</p></div>
}

function CompletionView({ provider, onConfirm, onReport, onBack }) {
  const [reported, setReported] = useState(false)
  if (reported) return <div className="confirmation-wrap"><span className="confirmation-mark"><ShieldCheck size={26} /></span><p className="eyebrow">FOLLOW-UP REQUESTED</p><h1>We’re here<br />to help.</h1><p className="confirmation-copy">Your concern has been added to this demo request. A real VyRo experience would connect you with the right support next.</p><button type="button" className="primary-button" onClick={onBack}>Return to request <ArrowRight size={15} /></button><p className="demo-note"><Check size={13} /> This is a simulated support state; no report was sent.</p></div>
  return <div className="confirmation-wrap completion-question"><span className="confirmation-mark"><CheckCircle2 size={26} /></span><p className="eyebrow">THE FINAL STEP</p><h1>Was the request completed successfully?</h1><p className="confirmation-copy">A quick confirmation keeps the request history clear for you and your provider.</p><div className="surface-card completion-provider-card"><ProviderAvatar provider={provider} size="small" /><span><strong>{provider.name}</strong><small>Kitchen tap leak repair · Request CV-2048</small></span></div><div className="completion-actions"><button type="button" className="primary-button" onClick={onConfirm}><Check size={14} /> Confirm completion</button><button type="button" className="secondary-button" onClick={() => { onReport(); setReported(true) }}>Report a problem</button></div><p className="demo-note"><ShieldCheck size={13} /> Your response is not sent anywhere in this prototype.</p></div>
}

function ReviewView({ provider, onDone }) {
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState("")
  const [selectedTags, setSelectedTags] = useState([])
  const [submitted, setSubmitted] = useState(false)
  const tags = ["On time", "Clear communication", "Quality work"]
  const toggleTag = (tag) => setSelectedTags((items) => items.includes(tag) ? items.filter((item) => item !== tag) : [...items, tag])
  if (submitted) return <div className="confirmation-wrap"><span className="confirmation-mark"><CheckCircle2 size={27} /></span><p className="eyebrow">REQUEST CONFIRMED · CV-2048</p><h1>Thank you, Amara.</h1><p className="confirmation-copy">Your {rating}-star review is connected to your completed request with {provider.name}.</p><div className="review-submitted-stars" aria-label={`${rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, index) => <Star key={index} size={18} fill={index < rating ? "currentColor" : "none"} />)}</div><button type="button" className="primary-button" onClick={onDone}>Back to VyRo <ArrowRight size={15} /></button><p className="demo-note"><Check size={13} /> This review is saved only in the current demo session.</p></div>
  return <form className="page-stack flow-page review-form" onSubmit={(event) => { event.preventDefault(); if (rating) setSubmitted(true) }}><button className="back-link" type="button" onClick={onDone}><ArrowLeft size={15} /> Back to home</button><div className="flow-heading"><p className="eyebrow">COMPLETION CONFIRMED · CV-2048</p><h1 className="page-title">How did the work go?</h1><p className="page-subtitle">Your review helps the next person choose with confidence.</p></div><section className="surface-card review-card"><div className="review-provider"><ProviderAvatar provider={provider} size="small" /><span><strong>{provider.name}</strong><small>Kitchen tap leak repair · Completed request</small></span></div><fieldset className="rating-fieldset"><legend>Overall experience</legend><div className="rating-buttons">{[1, 2, 3, 4, 5].map((value) => <button key={value} type="button" aria-label={`Rate ${value} out of 5 stars`} aria-pressed={rating === value} onClick={() => setRating(value)}><Star size={24} fill={rating >= value ? "currentColor" : "none"} /></button>)}</div><small>{rating ? ["", "Not as expected", "Could be better", "Good", "Really good", "Excellent"][rating] : "Select a rating"}</small></fieldset><fieldset className="review-tags-fieldset"><legend>What stood out? <span>Optional</span></legend><div className="review-tag-list">{tags.map((tag) => <button key={tag} type="button" className={selectedTags.includes(tag) ? "review-tag-selected" : ""} aria-pressed={selectedTags.includes(tag)} onClick={() => toggleTag(tag)}>{selectedTags.includes(tag) && <Check size={12} />}{tag}</button>)}</div></fieldset><label className="review-message-label" htmlFor="review-feedback">A few words about your experience <span>Optional</span></label><textarea id="review-feedback" rows="4" value={feedback} onChange={(event) => setFeedback(event.target.value)} placeholder="Share anything that could help another neighbour…" /></section><button className="primary-button wide-button" type="submit" disabled={!rating}>Submit review <ArrowRight size={15} /></button><p className="demo-note"><ShieldCheck size={13} /> Your feedback stays in this browser demo. It isn’t published.</p></form>
}

function MatchingState({ requestText, understanding, matchingStage }) {
  const labels = ["Understanding your request", "Finding providers nearby", "Checking availability", "Preparing your matches"]
  return <section className="matching-wrap" aria-live="polite"><span className="matching-orbit"><span /><span /><span /><Wrench size={19} /></span><p className="eyebrow">YOUR NEED, UNDERSTOOD</p><h1>{matchingStage === "understanding" ? "Getting a clearer picture…" : "Finding the right people for you…"}</h1><p className="matching-request">&ldquo;{requestText}&rdquo;</p>{understanding && <div className="understood-chip"><Check size={13} /> {understanding.capability} <span className="separator-dot">·</span> Your selected area</div>}<div className="matching-steps">{labels.map((label, index) => { const done = matchingStage === "matching" && index < 2; const current = matchingStage === "understanding" ? index === 0 : index === 2; return <div className={`matching-step ${done ? "matching-step-done" : ""} ${current ? "matching-step-current" : ""}`} key={label}><span className="matching-step-marker">{done ? <Check size={12} /> : current ? <span /> : null}</span>{label}{current && <span className="matching-live">IN PROGRESS</span>}</div> })}</div><span className="demo-note"><Check size={13} /> This matching moment is simulated using sample providers.</span></section>
}

export function RequestFlow({ step, requestText, understanding, matches = [], selectedProvider, booking, location, savedProviderIds = [], onSaveProvider, onBack, onQuotesBack, onOpenProfile, onQuote, onMessage, onBook, onConfirmBooking, onDone, onReview, onStepChange, onToast }) {
  const [sort, setSort] = useState("Best match")
  const providerList = matches?.length ? matches : providers
  const localizedProviders = providerList.map((item) => ({ ...item, location: `${location.neighbourhood}, ${location.city}`, quote: item.estimates?.[location.country] || item.quote }))
  const provider = selectedProvider || localizedProviders[0]
  if (step === "understanding" || step === "matching") return <MatchingState requestText={requestText} understanding={understanding} matchingStage={step} />
  if (step === "profile") return <ProfileView provider={provider} onBack={onBack} onQuote={onQuote} onMessage={onMessage} />
  if (step === "quotes") return <QuoteView provider={selectedProvider} providerOptions={localizedProviders} onBack={onQuotesBack} onBook={onBook} />
  if (step === "booking") return <BookingView provider={provider} location={location} onBack={() => onStepChange("quotes")} onConfirm={onConfirmBooking} />
  if (step === "confirmed") return <ConfirmedView date={booking?.date} time={booking?.time} provider={provider} location={location} onDone={onDone} onReview={onReview} />
  if (step === "tracking") return <TrackingView requestText={requestText} booking={booking} provider={provider} onBack={onBack} onReview={() => onStepChange("quotes")} onComplete={() => onStepChange("completion")} />
  if (step === "completion") return <CompletionView provider={provider} onConfirm={() => onStepChange("review")} onReport={() => onToast?.("A support follow-up has been added to this demo request.")} onBack={() => onStepChange("tracking")} />
  if (step === "review") return <ReviewView provider={provider} onDone={onDone} />
  const sortOptions = ["Best match", "Highest rated", "Available soonest"]
  const nextSort = () => setSort((value) => sortOptions[(sortOptions.indexOf(value) + 1) % sortOptions.length])
  const sortedProviders = [...localizedProviders].sort((a, b) => sort === "Highest rated" ? Number(b.rating) - Number(a.rating) : sort === "Available soonest" ? a.availability.localeCompare(b.availability) : localizedProviders.indexOf(a) - localizedProviders.indexOf(b))
  return <div className="page-stack flow-page">
    <div className="flow-heading results-heading"><button className="back-link" type="button" onClick={onBack}><ArrowLeft size={15} /> Back to home</button><p className="eyebrow">A FEW GOOD OPTIONS, CLOSE BY</p><h1 className="page-title">We found people<br />who can help.</h1><p className="page-subtitle">{understanding?.capability || "Local specialists"} near {location.neighbourhood}, {location.city} <span className="separator-dot">·</span> {localizedProviders.length} strong matches</p></div>
    <div className="match-context"><span className="match-context-check"><Check size={13} /></span><span><strong>We understood your request</strong><small>&ldquo;{requestText}&rdquo; <span className="separator-dot">·</span> {understanding?.detail || "A local specialist for your need"}</small></span><button type="button" onClick={() => onStepChange("tracking")}>Track request <ArrowRight size={14} /></button></div>
    <div className="results-toolbar"><span>BEST FIT FOR YOU <span className="separator-dot">·</span> {localizedProviders.length} providers</span><button type="button" onClick={nextSort} aria-label={`Sort providers, currently ${sort}`}><span>Sort: {sort}</span><ChevronRight size={14} /></button></div>
    <div className="provider-list">{sortedProviders.map((item) => <ProviderCard key={item.id} provider={item} onOpen={onOpenProfile} onQuote={onQuote} onSave={onSaveProvider} saved={savedProviderIds.includes(item.id)} />)}</div>
    <div className="results-no-match"><span><UserRound size={17} /></span><div><strong>Not quite what you&apos;re looking for?</strong><p>Tell us a little more and we&apos;ll refine these suggestions.</p></div><button type="button" className="secondary-button" onClick={onBack}>Add details</button></div>
    <p className="demo-note"><Check size={13} /> These are sample VyRo provider profiles created for the demo.</p>
  </div>
}
