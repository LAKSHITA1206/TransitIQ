import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { createSeatBooking, loadSeatBookings, removeSeatBooking, saveSeatBooking, type SeatBooking } from '@/seatBookings';
import {
  ArrowDownUp,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BusFront,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Globe2,
  MapPin,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  TrainFront,
  UsersRound,
  X,
} from 'lucide-react';

type TravelMode = 'Train' | 'Bus';
type Page = 'home' | 'journeys' | 'destinations' | 'network' | 'about';

type Journey = {
  operator: string;
  mode: TravelMode;
  from: string;
  to: string;
  code: string;
  duration: string;
  fare: string;
  accent: string;
};

const heroImage =
  'https://images.pexels.com/photos/7938364/pexels-photo-7938364.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const stationImage =
  'https://images.pexels.com/photos/17315130/pexels-photo-17315130.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const coastImage =
  'https://images.pexels.com/photos/12355020/pexels-photo-12355020.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const windowImage =
  'https://images.pexels.com/photos/35125523/pexels-photo-35125523.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const modernTrainImage =
  'https://images.pexels.com/photos/20058981/pexels-photo-20058981.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const journeys: Journey[] = [
  { operator: 'Eurostar', mode: 'Train', from: 'London', to: 'Paris', code: 'ES 9014', duration: '2h 16m', fare: 'from £49', accent: 'blue' },
  { operator: 'SBB · Glacier Express', mode: 'Train', from: 'Zürich', to: 'Chur', code: 'IC 3 561', duration: '1h 15m', fare: 'from CHF 38', accent: 'sand' },
  { operator: 'National Express', mode: 'Bus', from: 'Manchester', to: 'Edinburgh', code: 'NX 590', duration: '5h 10m', fare: 'from £24', accent: 'green' },
  { operator: 'Renfe', mode: 'Train', from: 'Madrid', to: 'Barcelona', code: 'AVE 03162', duration: '2h 30m', fare: 'from €39', accent: 'blue' },
];

type DestinationCategory = 'All' | 'Coast' | 'City' | 'Mountain';
type DestinationRegion = 'All' | 'Southern Europe' | 'Central Europe' | 'Western Europe';

type Destination = {
  name: string;
  category: Exclude<DestinationCategory, 'All'>;
  region: Exclude<DestinationRegion, 'All'>;
  image: string;
  route: string;
  note: string;
  mapX: number;
  mapY: number;
};

const destinationCatalog: Destination[] = [
  { name: 'Amalfi Coast', category: 'Coast', region: 'Southern Europe', image: coastImage, route: 'Naples · Sorrento · Salerno', note: 'Salt air, slow mornings', mapX: 55, mapY: 76 },
  { name: 'Vienna', category: 'City', region: 'Central Europe', image: stationImage, route: 'From €29 by rail', note: 'New corners, late arrivals', mapX: 67, mapY: 43 },
  { name: 'Swiss Alps', category: 'Mountain', region: 'Central Europe', image: heroImage, route: 'Zürich · Chur · Tirano', note: 'Panoramic routes, clear air', mapX: 58, mapY: 56 },
  { name: 'Paris', category: 'City', region: 'Western Europe', image: modernTrainImage, route: 'London · Paris · Amsterdam', note: 'A classic, seen differently', mapX: 39, mapY: 45 },
  { name: 'Cornwall', category: 'Coast', region: 'Western Europe', image: coastImage, route: 'London · Exeter · St Ives', note: 'Clifftops and open water', mapX: 27, mapY: 50 },
  { name: 'Chur', category: 'Mountain', region: 'Central Europe', image: windowImage, route: 'From CHF 38 by rail', note: 'The long way around', mapX: 59, mapY: 63 },
];

const navItems: { label: string; page: Page }[] = [
  { label: 'Journeys', page: 'journeys' },
  { label: 'Destinations', page: 'destinations' },
  { label: 'Our network', page: 'network' },
  { label: 'About us', page: 'about' },
];

function getPageFromPath(pathname: string): Page {
  const path = pathname.replace('/', '');
  return navItems.some((item) => item.page === path) ? (path as Page) : 'home';
}

function App() {
  const [page, setPage] = useState<Page>(() => getPageFromPath(window.location.pathname));
  const [travelMode, setTravelMode] = useState<TravelMode>('Train');
  const [from, setFrom] = useState('London St Pancras');
  const [to, setTo] = useState('Paris Gare du Nord');
  const [passengers, setPassengers] = useState(1);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [notice, setNotice] = useState('');
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const handlePopState = () => setPage(getPageFromPath(window.location.pathname));
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (nextPage: Page) => {
    setPage(nextPage);
    window.history.pushState({}, '', nextPage === 'home' ? '/' : `/${nextPage}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowMobileMenu(false);
  };

  const swapLocations = () => {
    setFrom(to);
    setTo(from);
  };

  const searchJourneys = () => {
    if (!from.trim() || !to.trim()) {
      setNotice('Add a departure and destination to search.');
      window.setTimeout(() => setNotice(''), 4200);
      return;
    }

    setSearching(true);
    window.setTimeout(() => {
      setSearching(false);
      setNotice(`Showing ${travelMode.toLowerCase()} journeys from ${from.split(' ')[0]} to ${to.split(' ')[0]}.`);
      window.setTimeout(() => setNotice(''), 4200);
    }, 650);
  };

  const bookingProps: BookingPanelProps = {
    travelMode,
    setTravelMode,
    from,
    to,
    setFrom,
    setTo,
    passengers,
    setPassengers,
    swapLocations,
    searchJourneys,
    searching,
  };

  return (
    <main className="site-shell">
      <div className="page-transition" key={page}>
        {page === 'home' && <HomePage onNavigate={navigate} showMobileMenu={showMobileMenu} setShowMobileMenu={setShowMobileMenu} bookingProps={bookingProps} />}
        {page === 'journeys' && <JourneysPage onNavigate={navigate} showMobileMenu={showMobileMenu} setShowMobileMenu={setShowMobileMenu} bookingProps={bookingProps} />}
        {page === 'destinations' && <DestinationsPage onNavigate={navigate} showMobileMenu={showMobileMenu} setShowMobileMenu={setShowMobileMenu} />}
        {page === 'network' && <NetworkPage onNavigate={navigate} showMobileMenu={showMobileMenu} setShowMobileMenu={setShowMobileMenu} />}
        {page === 'about' && <AboutPage onNavigate={navigate} showMobileMenu={showMobileMenu} setShowMobileMenu={setShowMobileMenu} />}
      </div>
      {notice && <div className="search-notice"><Check size={16} /> {notice}</div>}
    </main>
  );
}

type HeaderProps = {
  page: Page;
  onNavigate: (page: Page) => void;
  showMobileMenu: boolean;
  setShowMobileMenu: (show: boolean) => void;
  transparent?: boolean;
};

function SiteHeader({ page, onNavigate, showMobileMenu, setShowMobileMenu, transparent = false }: HeaderProps) {
  return (
    <header className={`topbar ${transparent ? '' : 'subpage-topbar'}`}>
      <a className="brand" href="/" onClick={(event) => { event.preventDefault(); onNavigate('home'); }} aria-label="TransitIQ home">
        <span className="brand-mark"><span /><span /><span /></span>
        <span>Transit<span>IQ</span></span>
      </a>
      <nav className={`main-nav ${showMobileMenu ? 'is-open' : ''}`} aria-label="Primary navigation">
        {navItems.map((item) => (
          <a className={page === item.page ? 'active' : ''} href={`/${item.page}`} key={item.page} onClick={(event) => { event.preventDefault(); onNavigate(item.page); }}>
            {item.label}
          </a>
        ))}
      </nav>
      <div className="topbar-actions">
        <button className="language-button" type="button"><span className="language-dot" /> EN <ChevronDown size={13} /></button>
        <button className="text-button" type="button">Sign in</button>
        <button className="outline-button compact" type="button">Join TransitIQ</button>
      </div>
      <button className="mobile-menu-button" type="button" onClick={() => setShowMobileMenu(!showMobileMenu)} aria-label="Toggle navigation">
        {showMobileMenu ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  );
}

type PageFrameProps = Omit<HeaderProps, 'transparent'>;

function PageFrame({ children, page, onNavigate, showMobileMenu, setShowMobileMenu, className = '' }: PageFrameProps & { children: ReactNode; className?: string }) {
  return (
    <div className={`page-frame ${className}`}>
      <SiteHeader page={page} onNavigate={onNavigate} showMobileMenu={showMobileMenu} setShowMobileMenu={setShowMobileMenu} />
      {children}
    </div>
  );
}

type HomePageProps = {
  onNavigate: (page: Page) => void;
  showMobileMenu: boolean;
  setShowMobileMenu: (show: boolean) => void;
  bookingProps: BookingPanelProps;
};

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(element);
      }
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useReveal();
  const style = { '--reveal-delay': `${delay}ms` } as CSSProperties;

  return <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`} style={style}>{children}</div>;
}

function HomePage({ onNavigate, showMobileMenu, setShowMobileMenu, bookingProps }: HomePageProps) {
  const heroRef = useRef<HTMLElement>(null);

  const handleHeroPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!heroRef.current || event.pointerType === 'touch') return;
    const bounds = heroRef.current.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 10;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 7;
    heroRef.current.style.setProperty('--pointer-x', `${x}px`);
    heroRef.current.style.setProperty('--pointer-y', `${y}px`);
  };

  const resetHeroPointer = () => {
    heroRef.current?.style.setProperty('--pointer-x', '0px');
    heroRef.current?.style.setProperty('--pointer-y', '0px');
  };

  return (
    <div className="home-page">
      <section className="hero hero--interactive" ref={heroRef} onPointerMove={handleHeroPointerMove} onPointerLeave={resetHeroPointer} style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero-shade" />
        <div className="hero-grid" />
        <SiteHeader page="home" onNavigate={onNavigate} showMobileMenu={showMobileMenu} setShowMobileMenu={setShowMobileMenu} transparent />
        <div className="hero-content" id="top">
          <div className="hero-kicker"><span className="kicker-line" /> The new way to move</div>
          <h1><span className="hero-word">Your</span>{' '}<span className="hero-word">next</span>{' '}<span className="hero-word"><em>journey</em></span><br /><span className="hero-word">starts</span>{' '}<span className="hero-word">here.</span></h1>
          <p className="hero-copy">Discover bus and railway journeys, explore new routes,<br className="desktop-only" /> and book the moments in between.</p>
          <div className="hero-footnote"><span>01</span><i /> 04 &nbsp; / &nbsp; Connected journeys across Europe</div>
        </div>
        <div className="hero-side-note"><span>SCROLL TO EXPLORE</span><div className="scroll-line" /></div>
        <BookingPanel {...bookingProps} />
      </section>

      <Reveal className="intro-section section-wrap">
        <div className="section-overline"><span>01 /</span> Curated routes, considered differently</div>
        <div className="intro-layout">
          <div className="intro-copy">
            <h2>Travel is the space <br />between <em>here</em> and there.</h2>
            <p>From early morning platforms to the view that changes everything, TransitIQ makes every part of the journey feel considered.</p>
            <button className="arrow-link" type="button" onClick={() => onNavigate('network')}>Explore the network <ArrowUpRight size={17} /></button>
            <div className="mini-stat"><strong>48</strong><span>countries<br />connected</span></div>
          </div>
          <div className="collage">
            <div className="station-photo image-frame"><img src={stationImage} alt="Quiet railway station platform" /></div>
            <div className="coast-photo image-frame"><img src={coastImage} alt="Cliffs and blue water at the coast" /></div>
            <div className="window-photo image-frame"><img src={windowImage} alt="Autumn landscape seen from a train cabin" /></div>
            <div className="collage-note"><span className="note-number">02</span><span>Make room<br />for the view.</span></div>
            <div className="image-caption">A slower way through<br />the places that matter.</div>
          </div>
        </div>
      </Reveal>

      <Reveal className="journeys-section section-wrap">
        <div className="section-heading-row">
          <div><div className="section-overline"><span>02 /</span> Take the scenic route</div><h2>Popular <em>journeys</em></h2></div>
          <div className="heading-aside"><span>Explore the routes our travellers<br />are taking right now.</span><button className="circle-arrow" type="button" onClick={() => onNavigate('journeys')} aria-label="View all journeys"><ArrowRight size={19} /></button></div>
        </div>
        <div className="journey-list">{journeys.slice(0, 3).map((journey, index) => <JourneyRow key={journey.code} journey={journey} index={index} />)}</div>
      </Reveal>

      <Reveal className="network-strip">
        <div className="network-inner section-wrap">
          <div className="network-label"><span className="kicker-line dark" /> TransitIQ network</div>
          <div className="network-statement">One platform.<br /><em>Everywhere.</em></div>
          <div className="network-detail"><p>Routes that bring cities closer, with the clarity to make choosing your next stop feel effortless.</p><button className="arrow-link light" type="button" onClick={() => onNavigate('network')}>Discover our network <ArrowUpRight size={17} /></button></div>
          <NetworkLines />
        </div>
      </Reveal>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
}

type FeaturePageProps = Omit<HomePageProps, 'bookingProps'>;

function JourneysPage({ onNavigate, showMobileMenu, setShowMobileMenu, bookingProps }: HomePageProps) {
  return (
    <PageFrame page="journeys" onNavigate={onNavigate} showMobileMenu={showMobileMenu} setShowMobileMenu={setShowMobileMenu} className="journeys-page">
      <section className="subpage-hero journeys-page-hero">
        <div className="journeys-hero-grid" aria-hidden="true" />
        <div className="section-wrap subpage-hero-copy"><div className="section-overline"><span>01 /</span> The journey starts here</div><h1>Find your <em>way.</em></h1><p>Search thousands of train and bus connections across Europe. One clear view from departure to arrival.</p><div className="journeys-hero-note"><span>Live departure intelligence</span><strong>04 / 48</strong></div></div>
        <div className="journeys-hero-rail" aria-hidden="true"><span>TransitIQ / 2026</span><i /><span>51° 30′ N&nbsp;&nbsp; 0° 07′ W</span></div>
        <BookingPanel {...bookingProps} />
      </section>
      <Reveal className="page-content section-wrap">
        <div className="page-heading-line"><div><div className="section-overline"><span>02 /</span> Live route library</div><h2>Popular <em>right now</em></h2></div><span className="result-count">4,821 routes available today</span></div>
        <div className="journey-list page-journey-list">{journeys.map((journey, index) => <JourneyRow key={journey.code} journey={journey} index={index} />)}</div>
        <div className="journey-bottom-note"><span>Can’t find your route?</span><div className="journey-bottom-actions"><button className="arrow-link" type="button" onClick={() => document.getElementById('seat-selection')?.scrollIntoView({ behavior: 'smooth' })}>Preview the carriage <ArrowRight size={17} /></button><button className="arrow-link" type="button" onClick={() => onNavigate('network')}>Explore the full network <ArrowUpRight size={17} /></button></div></div>
      </Reveal>
      <Reveal className="seat-selection-section section-wrap"><SeatPicker /></Reveal>
    </PageFrame>
  );
}

const cabinRows = [
  { number: '01', seats: ['1A', '1B', '1C', '1D'] },
  { number: '02', seats: ['2A', '2B', '2C', '2D'] },
  { number: '03', seats: ['3A', '3B', '3C', '3D'] },
  { number: '04', seats: ['4A', '4B', '4C', '4D'] },
  { number: '05', seats: ['5A', '5B', '5C', '5D'] },
  { number: '06', seats: ['6A', '6B', '6C', '6D'] },
];

const baseUnavailableSeats = new Set(['1B', '2D', '4A', '5C', '6D']);

const SEAT_PICKER_SERVICE = {
  scheduleCode: 'ES 9014',
  route: 'London → Paris',
  carriage: 'Carriage 07 · Standard Premier',
  seatClass: 'Standard Premier',
  fare: 49,
};

function SeatPicker() {
  const [bookings, setBookings] = useState<SeatBooking[]>(() => loadSeatBookings());
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const [isHeld, setIsHeld] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [holdError, setHoldError] = useState('');

  const activeHold = bookings.find((booking) => booking.scheduleCode === SEAT_PICKER_SERVICE.scheduleCode) ?? null;
  const unavailableSeats = new Set(baseUnavailableSeats);
  bookings.forEach((booking) => unavailableSeats.add(booking.seat));

  const chooseSeat = (seat: string) => {
    setSelectedSeat(seat);
    setIsHeld(false);
    setHoldError('');
  };

  const holdSeat = () => {
    if (!selectedSeat) return;
    setIsSaving(true);
    setHoldError('');
    window.setTimeout(() => {
      try {
        const booking = createSeatBooking({
          scheduleCode: SEAT_PICKER_SERVICE.scheduleCode,
          route: SEAT_PICKER_SERVICE.route,
          carriage: SEAT_PICKER_SERVICE.carriage,
          seat: selectedSeat,
          seatClass: SEAT_PICKER_SERVICE.seatClass,
          fare: SEAT_PICKER_SERVICE.fare,
        });
        saveSeatBooking(booking);
        setBookings(loadSeatBookings());
        setIsHeld(true);
      } catch {
        setHoldError('We could not hold that seat. Please try again.');
      } finally {
        setIsSaving(false);
      }
    }, 550);
  };

  const releaseHold = () => {
    if (!activeHold) return;
    removeSeatBooking(activeHold.id);
    setBookings(loadSeatBookings());
    if (selectedSeat === activeHold.seat) {
      setSelectedSeat(null);
      setIsHeld(false);
    }
  };

  return (
    <section id="seat-selection" className="seat-picker">
      <div className="seat-picker-heading"><div><div className="section-overline"><span>03 /</span> Inside the carriage</div><h2>Take the <em>window seat.</em></h2><p>Move through the carriage, then choose the view you want to wake up to.</p></div><div className="seat-picker-route"><span>Eurostar · ES 9014</span><strong>London → Paris</strong><small>Carriage 07 · Standard Premier</small></div></div>
      <div className="train-cabin-scene">
        <div className="cabin-ceiling"><span>CAR 07</span><i /><span>FRONT</span></div>
        <div className="cabin-windows"><i /><i /><i /><i /><i /></div>
        <div className="cabin-floor" aria-hidden="true" />
        <div className="seat-map" aria-label="Train seat map">
          {cabinRows.map((row) => <div className="cabin-row" key={row.number}><span className="cabin-row-number">{row.number}</span><CabinSeat id={row.seats[0]} selected={selectedSeat === row.seats[0]} unavailable={unavailableSeats.has(row.seats[0])} onSelect={chooseSeat} /><CabinSeat id={row.seats[1]} selected={selectedSeat === row.seats[1]} unavailable={unavailableSeats.has(row.seats[1])} onSelect={chooseSeat} /><span className="cabin-aisle" aria-hidden="true" /><CabinSeat id={row.seats[2]} selected={selectedSeat === row.seats[2]} unavailable={unavailableSeats.has(row.seats[2])} onSelect={chooseSeat} /><CabinSeat id={row.seats[3]} selected={selectedSeat === row.seats[3]} unavailable={unavailableSeats.has(row.seats[3])} onSelect={chooseSeat} /></div>)}
        </div>
        <div className="cabin-side-label cabin-side-label-left">WINDOW</div><div className="cabin-side-label cabin-side-label-right">WINDOW</div>
      </div>
      <div className="seat-picker-footer"><div className="seat-legend"><span><i className="seat-legend-dot available" /> Available</span><span><i className="seat-legend-dot selected" /> Your seat</span><span><i className="seat-legend-dot unavailable" /> Occupied</span></div><div className="seat-selection-summary"><span>{isHeld && activeHold ? `Seat ${activeHold.seat} held · PNR ${activeHold.pnr}` : holdError || (selectedSeat ? `Seat ${selectedSeat} selected` : 'Choose a seat to continue')}</span><div className="seat-hold-actions"><button className={`seat-hold-button ${isHeld ? 'is-held' : ''}`} type="button" disabled={!selectedSeat || isSaving || Boolean(activeHold)} onClick={holdSeat}>{isHeld ? 'Seat held' : isSaving ? 'Holding…' : 'Hold this seat'} <ArrowRight size={15} /></button>{activeHold && <button className="seat-release-button" type="button" onClick={releaseHold}>Release</button>}</div></div></div>
    </section>
  );
}

function CabinSeat({ id, selected, unavailable, onSelect }: { id: string; selected: boolean; unavailable: boolean; onSelect: (seat: string) => void }) {
  return <button className={`cabin-seat ${selected ? 'is-selected' : ''} ${unavailable ? 'is-unavailable' : ''}`} type="button" disabled={unavailable} onClick={() => onSelect(id)} aria-label={`Seat ${id}${unavailable ? ', occupied' : ''}`} aria-pressed={selected}><span>{id}</span></button>;
}

function DestinationsPage({ onNavigate, showMobileMenu, setShowMobileMenu }: FeaturePageProps) {
  const [category, setCategory] = useState<DestinationCategory>('All');
  const [region, setRegion] = useState<DestinationRegion>('All');
  const [selectedDestinationName, setSelectedDestinationName] = useState<string | null>(null);
  const [slideCoverActive, setSlideCoverActive] = useState(true);
  const filteredDestinations = destinationCatalog.filter((destination) => {
    const categoryMatches = category === 'All' || destination.category === category;
    const regionMatches = region === 'All' || destination.region === region;
    return categoryMatches && regionMatches;
  });
  const visibleDestinations = filteredDestinations.length > 0 ? filteredDestinations : destinationCatalog.slice(0, 2);
  const selectedDestination = filteredDestinations.find((destination) => destination.name === selectedDestinationName);
  const feature = selectedDestination ?? visibleDestinations[0];
  const supporting = visibleDestinations.find((destination) => destination.name !== feature.name) ?? visibleDestinations[0];
  const filterKey = `${category}-${region}`;
  const viewKey = `${filterKey}-${feature.name}`;

  useEffect(() => {
    setSlideCoverActive(true);
    const coverTimer = window.setTimeout(() => setSlideCoverActive(false), 760);
    return () => window.clearTimeout(coverTimer);
  }, [viewKey]);

  return (
    <PageFrame page="destinations" onNavigate={onNavigate} showMobileMenu={showMobileMenu} setShowMobileMenu={setShowMobileMenu} className="destinations-page">
      <section className="destination-intro section-wrap"><div className="destination-intro-index" aria-hidden="true">A / 04</div><div className="section-overline"><span>01 /</span> Go somewhere worth going</div><h1>See the world<br />from a <em>different</em><br />window.</h1><div className="destination-intro-footer"><p>We connect the cities, coastlines and countryside that make a journey worth taking. Start with a place, then see where the rails lead.</p><button className="circle-arrow" type="button" onClick={() => onNavigate('journeys')} aria-label="Find a journey"><ArrowDownUp size={18} /></button></div></section>
      <Reveal className="destination-gallery section-wrap">
        <DestinationMap destinations={filteredDestinations} selectedName={filteredDestinations.length > 0 ? feature.name : ''} onSelect={setSelectedDestinationName} />
        <div className="destination-filter-bar">
          <div className="destination-filter-group"><span>Travel by</span><div className="destination-pills" role="group" aria-label="Filter by destination category">{(['All', 'Coast', 'City', 'Mountain'] as DestinationCategory[]).map((option) => <button className={category === option ? 'active' : ''} key={option} type="button" onClick={() => setCategory(option)}>{option}</button>)}</div></div>
          <label className="destination-region-select"><span>Region</span><select value={region} onChange={(event) => setRegion(event.target.value as DestinationRegion)} aria-label="Filter by region"><option value="All">Everywhere</option><option value="Southern Europe">Southern Europe</option><option value="Central Europe">Central Europe</option><option value="Western Europe">Western Europe</option></select><ChevronDown size={14} /></label>
          <span className="destination-result-count"><strong>{filteredDestinations.length || 0}</strong> of {destinationCatalog.length} places</span>
        </div>
        <div className="destination-filter-stage" key={viewKey}>
          <div className={`destination-slide-cover ${slideCoverActive ? 'is-active' : ''}`} aria-hidden="true"><div className="destination-cover-logo"><span className="brand-mark"><span /><span /><span /></span><span>Transit<span>IQ</span></span></div><span>Finding your next view</span></div>
          <div className="destination-feature image-frame"><img src={feature.image} alt={`${feature.name} destination`} /><div className="destination-overlay"><span>01 / {feature.region}</span><strong>{feature.name}</strong><small>{feature.route}</small></div><span className="destination-image-index">{feature.category}</span></div>
          <div className="destination-side image-frame"><img src={supporting.image} alt={`${supporting.name} destination`} /><div className="destination-overlay"><span>02 / {supporting.region}</span><strong>{supporting.name}</strong><small>{supporting.note}</small></div><span className="destination-image-index">{supporting.category}</span></div>
          <div className="destination-caption"><span>{filteredDestinations.length === 0 ? 'Try another edit' : 'Travel further'}</span><strong>{String(filteredDestinations.length).padStart(2, '0')}</strong><span>places to begin</span></div>
          {filteredDestinations.length === 0 && <button className="destination-reset" type="button" onClick={() => { setCategory('All'); setRegion('All'); }}>Reset filters <ArrowRight size={15} /></button>}
        </div>
      </Reveal>
      <Reveal className="destination-list section-wrap"><div className="section-overline"><span>02 /</span> Choose your atmosphere</div><div className="destination-list-grid"><DestinationLine title="The coast" meta="Salt air · slow mornings" /><DestinationLine title="The highlands" meta="Mountain air · panoramic routes" /><DestinationLine title="The city" meta="New corners · late arrivals" /></div></Reveal>
    </PageFrame>
  );
}

function DestinationMap({ destinations, selectedName, onSelect }: { destinations: Destination[]; selectedName: string; onSelect: (name: string) => void }) {
  const availableNames = new Set(destinations.map((destination) => destination.name));

  return (
    <div className="destination-map">
      <div className="destination-map-heading"><div><span className="section-overline"><span>Atlas /</span> Regional edit</span><strong>Choose a point of view.</strong></div><span>{destinations.length} {destinations.length === 1 ? 'place' : 'places'} in view</span></div>
      <div className="destination-map-plot">
        <svg viewBox="0 0 800 330" aria-hidden="true"><path className="map-land" d="M139 68 190 42 244 52 286 34 342 48 395 34 452 52 507 44 558 68 625 70 681 112 645 145 674 178 645 198 604 197 582 232 536 221 504 246 461 237 428 270 381 255 349 276 309 253 270 265 230 238 190 240 162 211 126 204 141 169 111 145Z" /><path className="map-route map-route-a" d="M197 104 C282 82 354 117 421 148 S552 160 646 137" /><path className="map-route map-route-b" d="M278 216 C347 180 412 171 495 192 S581 214 629 188" /><path className="map-route map-route-c" d="M392 54 C412 103 415 139 454 181 S476 231 506 266" /></svg>
        {destinationCatalog.map((destination) => {
          const isAvailable = availableNames.has(destination.name);
          const isSelected = selectedName === destination.name;
          return <button className={`map-pin ${isAvailable ? 'is-available' : 'is-muted'} ${isSelected ? 'is-selected' : ''}`} key={destination.name} type="button" style={{ left: `${destination.mapX}%`, top: `${destination.mapY}%` }} onClick={() => onSelect(destination.name)} disabled={!isAvailable} aria-label={`Show ${destination.name}`} aria-pressed={isSelected}><span className="map-pin-core" /><span className="map-pin-label">{destination.name}</span></button>;
        })}
      </div>
      <div className="destination-map-footer"><span><i className="map-key-dot" /> Curated by TransitIQ</span><span>Click an active point to update the gallery</span></div>
    </div>
  );
}

function DestinationLine({ title, meta }: { title: string; meta: string }) {
  return <button className="destination-line" type="button"><span>{title}</span><small>{meta}</small><ArrowUpRight size={20} /></button>;
}

function NetworkPage({ onNavigate, showMobileMenu, setShowMobileMenu }: FeaturePageProps) {
  return (
    <PageFrame page="network" onNavigate={onNavigate} showMobileMenu={showMobileMenu} setShowMobileMenu={setShowMobileMenu} className="network-page">
      <section className="network-page-hero"><NetworkLines /><div className="network-scanline" aria-hidden="true" /><div className="section-wrap network-page-copy"><div className="section-overline"><span>01 /</span> The TransitIQ network</div><h1>One platform.<br /><em>Everywhere.</em></h1><p>From a first-mile connection to the last stop home, our network brings the whole journey together.</p><span className="network-live-label"><i /> Network live · 12,048 routes mapped</span></div><div className="section-wrap network-stats"><div><strong>48</strong><span>countries<br />connected</span></div><div><strong>12k</strong><span>routes<br />mapped</span></div><div><strong>96%</strong><span>on-time<br />connections</span></div></div></section>
      <Reveal className="network-routes section-wrap"><div className="page-heading-line"><div><div className="section-overline"><span>02 /</span> A closer look</div><h2>Routes with <em>range.</em></h2></div><span className="result-count">Updated 12 Dec 2026</span></div><div className="network-route-grid"><NetworkRoute number="01" region="Western line" route="London — Paris — Amsterdam" detail="12 operators · 94 daily departures" /><NetworkRoute number="02" region="Alpine line" route="Zürich — Chur — Tirano" detail="8 operators · 36 daily departures" /><NetworkRoute number="03" region="Mediterranean line" route="Madrid — Barcelona — Marseille" detail="15 operators · 52 daily departures" /></div></Reveal>
      <Reveal className="network-quote"><div className="section-wrap"><Sparkles size={20} /><p>“The best journey is the one that leaves room for the unexpected.”</p><span>— The TransitIQ principle</span></div></Reveal>
    </PageFrame>
  );
}

function NetworkRoute({ number, region, route, detail }: { number: string; region: string; route: string; detail: string }) {
  return <div className="network-route"><span className="route-number">{number}</span><div><small>{region}</small><strong>{route}</strong><span>{detail}</span></div><ArrowUpRight size={21} /></div>;
}

function AboutPage({ onNavigate, showMobileMenu, setShowMobileMenu }: FeaturePageProps) {
  return (
    <PageFrame page="about" onNavigate={onNavigate} showMobileMenu={showMobileMenu} setShowMobileMenu={setShowMobileMenu} className="about-page">
      <section className="about-hero section-wrap"><div className="about-hero-index" aria-hidden="true">EST.<br /><strong>2025</strong></div><div className="section-overline"><span>01 /</span> A better way to move</div><h1>Good journeys<br />change the way<br />we <em>arrive.</em></h1><div className="about-hero-aside"><p>TransitIQ is a travel platform for people who believe getting there is part of being there.</p><button className="arrow-link" type="button" onClick={() => onNavigate('journeys')}>Find your next journey <ArrowUpRight size={17} /></button></div><div className="about-hero-line" aria-hidden="true" /></section>
      <Reveal className="about-principles"><div className="section-wrap"><div className="section-overline"><span>02 /</span> What we believe</div><div className="principle-grid"><Principle icon={<Globe2 size={21} />} title="Go further" text="The best routes are not always the fastest. We help you see more of the world in between." /><Principle icon={<ShieldCheck size={21} />} title="Move with confidence" text="Clear information, trusted operators and one considered experience from search to arrival." /><Principle icon={<Sparkles size={21} />} title="Leave room" text="Travel should feel open, not over-planned. Choose your route and keep the rest for the view." /></div></div></Reveal>
      <Reveal className="about-photo-section section-wrap"><div className="about-photo image-frame"><img src={heroImage} alt="Train moving through the Swiss Alps" /></div><div className="about-photo-copy"><span className="section-overline"><span>03 /</span> The long way around</span><h2>Made for the<br /><em>in-between.</em></h2><p>TransitIQ brings the practical and the poetic together, so the journey feels as considered as the place you are going.</p></div></Reveal>
      <div className="about-cta section-wrap"><span>Ready when you are.</span><button className="arrow-link" type="button" onClick={() => onNavigate('journeys')}>Start exploring <ArrowUpRight size={17} /></button></div>
    </PageFrame>
  );
}

function Principle({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return <div className="principle"><span className="principle-icon">{icon}</span><h3>{title}</h3><p>{text}</p></div>;
}

function SiteFooter({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return <footer className="footer section-wrap"><a className="brand footer-brand" href="/" onClick={(event) => { event.preventDefault(); onNavigate('home'); }}><span className="brand-mark dark-mark"><span /><span /><span /></span><span>Transit<span>IQ</span></span></a><div className="footer-meta"><span>Every journey, beautifully connected.</span><span>© 2025 TransitIQ</span></div><div className="footer-links"><button type="button" onClick={() => onNavigate('about')}>Journal</button><button type="button" onClick={() => onNavigate('about')}>Help centre</button><button type="button" onClick={() => onNavigate('about')}>Instagram ↗</button></div><button className="back-top" type="button" onClick={scrollToTop}><ArrowUp size={14} /><span>Back to top</span></button></footer>;
}

function NetworkLines() {
  return <div className="network-map-lines" aria-hidden="true"><span /><span /><span /><span /></div>;
}

type BookingPanelProps = {
  travelMode: TravelMode;
  setTravelMode: (mode: TravelMode) => void;
  from: string;
  to: string;
  setFrom: (value: string) => void;
  setTo: (value: string) => void;
  passengers: number;
  setPassengers: (value: number) => void;
  swapLocations: () => void;
  searchJourneys: () => void;
  searching: boolean;
};

function BookingPanel({ travelMode, setTravelMode, from, to, setFrom, setTo, passengers, setPassengers, swapLocations, searchJourneys, searching }: BookingPanelProps) {
  return <div className="booking-panel"><div className="booking-topline"><div className="mode-tabs" role="tablist" aria-label="Journey type">{(['Train', 'Bus'] as TravelMode[]).map((mode) => <button className={travelMode === mode ? 'selected' : ''} key={mode} type="button" onClick={() => setTravelMode(mode)} role="tab" aria-selected={travelMode === mode}>{mode === 'Train' ? <TrainFront size={17} /> : <BusFront size={17} />}{mode}</button>)}</div><span className="panel-helper">Search the whole journey</span></div><div className="booking-fields"><label className="booking-field location-field"><span>From</span><div className="field-input"><MapPin size={15} /><input value={from} onChange={(event) => setFrom(event.target.value)} aria-label="Departure location" /></div></label><button className="swap-button" type="button" onClick={swapLocations} aria-label="Swap departure and destination"><ArrowDownUp size={15} /></button><label className="booking-field location-field"><span>To</span><div className="field-input"><MapPin size={15} /><input value={to} onChange={(event) => setTo(event.target.value)} aria-label="Destination" /></div></label><label className="booking-field date-field"><span>Departure</span><div className="field-input"><CalendarDays size={15} /><input type="text" value="Tue, 14 Jan" readOnly aria-label="Departure date" /></div></label><label className="booking-field date-field return-field"><span>Return <small>Optional</small></span><div className="field-input"><CalendarDays size={15} /><input type="text" value="Add date" readOnly aria-label="Return date" /></div></label><label className="booking-field passenger-field"><span>Passengers</span><div className="passenger-control"><UsersRound size={15} /><button type="button" onClick={() => setPassengers(Math.max(1, passengers - 1))} aria-label="Remove passenger">−</button><strong>{passengers}</strong><button type="button" onClick={() => setPassengers(passengers + 1)} aria-label="Add passenger">+</button></div></label><button className={`search-button ${searching ? 'is-loading' : ''}`} type="button" onClick={searchJourneys} disabled={searching}>{searching ? <><span className="search-spinner" /> Searching</> : <><Search size={18} /> Search</>}</button></div></div>;
}

function JourneyRow({ journey, index }: { journey: Journey; index: number }) {
  return <button className="journey-row" type="button"><div className={`journey-index ${journey.accent}`}>0{index + 1}</div><div className="journey-operator"><span className="operator-icon">{journey.mode === 'Train' ? <TrainFront size={18} /> : <BusFront size={18} />}</span><div><strong>{journey.operator}</strong><span>{journey.code} <i>·</i> {journey.mode}</span></div></div><div className="journey-route"><strong>{journey.from}</strong><span className="route-track"><i /><span /><i /></span><strong>{journey.to}</strong></div><div className="journey-detail"><span><Clock3 size={14} /> {journey.duration}</span><span>{journey.fare}</span></div><div className="journey-arrow"><ArrowUpRight size={21} /></div></button>;
}

export default App;
