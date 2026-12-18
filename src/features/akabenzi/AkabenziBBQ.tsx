'use client';

import type { FormEvent } from 'react';
import { useEffect, useRef, useState } from 'react';

type MenuKey = 'pork' | 'goat' | 'chicken' | 'beef';

type MenuEntry = {
  label: string;
  titleLead: string;
  titleEm: string;
  copy: string;
  note: string;
  image: string;
  alt: string;
  items: [string, string][];
};

const menuData: Record<MenuKey, MenuEntry> = {
  pork: {
    label: 'PORK / HOUSE FAVOURITE',
    titleLead: 'Akabenzi',
    titleEm: 'pork platter',
    copy: 'Crisp-edged pork, smoky seasoning, fresh onion, and all the room you need for one more bite.',
    note: 'Best shared with friends',
    image: '/assets/akabenzi-bbq-platter.jpg',
    alt: 'Golden grilled pork served on a cream plate',
    items: [
      ['Pork ribs & belly', 'Slow, smoky, and caramelised'],
      ['Akabenzi dry-fry', 'Our crisp-edged signature'],
      ['Mixed pork platter', 'For the table that means it'],
    ],
  },
  goat: {
    label: 'GOAT / FIRE-ROASTED',
    titleLead: 'Nyama',
    titleEm: 'choma goat',
    copy: 'The classic East African grill: tender goat, charred edges, salt, and a squeeze of something bright.',
    note: 'Ask about today’s cut',
    image: '/assets/akabenzi-bbq-platter.jpg',
    alt: 'Grilled meat platter ready to share',
    items: [
      ['Goat nyama choma', 'Charred, tender, deeply savoury'],
      ['Goat ribs', 'Slow-roasted for the table'],
      ['Goat mixed platter', 'A little of the good stuff'],
    ],
  },
  chicken: {
    label: 'CHICKEN / GRILL-FRESH',
    titleLead: 'Chicken',
    titleEm: 'off the fire',
    copy: 'Juicy chicken, smoky skin, and the kind of seasoning that keeps the conversation going between bites.',
    note: 'Great with a cold drink',
    image: '/assets/akabenzi-bbq-platter.jpg',
    alt: 'Akabenzi BBQ food and grill atmosphere',
    items: [
      ['Half grilled chicken', 'Smoky skin, juicy centre'],
      ['Chicken wings', 'Sticky, spicy, shareable'],
      ['Chicken platter', 'Made for the middle of the table'],
    ],
  },
  beef: {
    label: 'BEEF / SLOW-ROASTED',
    titleLead: 'Beef',
    titleEm: 'with a story',
    copy: 'Slow-roasted, perfectly grilled, and packed with flavour. Come hungry and leave satisfied.',
    note: 'Pair it with a cocktail',
    image: '/assets/akabenzi-bbq-platter.jpg',
    alt: 'Akabenzi BBQ platter with grilled meat and fries',
    items: [
      ['Beef ribs', 'Long-cooked, finished hot'],
      ['Beef steak', 'Grilled to your liking'],
      ['Beef platter', 'A generous house spread'],
    ],
  },
};

const menuTabs: { key: MenuKey; label: string }[] = [
  { key: 'pork', label: 'Pork' },
  { key: 'goat', label: 'Goat' },
  { key: 'chicken', label: 'Chicken' },
  { key: 'beef', label: 'Beef' },
];

const navItems = [
  { href: '#experience', label: 'The experience' },
  { href: '#menu', label: 'Menu' },
  { href: '#spaces', label: 'Our spaces' },
  { href: '#visit', label: 'Visit' },
];

const serviceHighlights = [
  { icon: '01', title: 'Happy-hour food', note: 'Good bites, easy energy' },
  { icon: '02', title: 'Fireplace', note: 'Warm nights, slow conversations' },
  { icon: '03', title: 'Great cocktails', note: 'Bright pours, late finishes' },
];

export function AkabenziBBQ() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey>('pork');
  const [reserveOpen, setReserveOpen] = useState(false);
  const [reserveMessage, setReserveMessage] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [note, setNote] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const menu = menuData[activeMenu];

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }
    toastTimer.current = setTimeout(setToast, 2800, null);
  };

  useEffect(() => () => {
    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }
  }, []);

  useEffect(() => {
    if (!reserveOpen) {
      return;
    }
    document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    nameInputRef.current?.focus({ preventScroll: true });
  }, [reserveOpen]);

  const handleReserve = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReserveMessage('Thanks — the Akabenzi team will be in touch about your table enquiry.');
    setName('');
    setContact('');
    setNote('');
    showToast('Table enquiry received.');
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="site-shell">
        <header className="site-header" id="top">
          <a className="brand" href="#top" aria-label="Akabenzi BBQ home">
            <span className="brand-mark">
              A
              <span>•</span>
            </span>
            <span className="brand-copy">
              <strong>AKABENZI</strong>
              <small>BBQ · LOUNGE · CLUB</small>
            </span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen(open => !open)}
          >
            <span className="sr-only">Toggle navigation</span>
            <i />
            <i />
          </button>
          <nav className={`site-nav${menuOpen ? ' is-open' : ''}`} id="site-nav" aria-label="Primary navigation">
            {navItems.map(item => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
          </nav>
          <a className="header-cta" href="#visit">
            Find us
            {' '}
            <span aria-hidden="true">↗</span>
          </a>
        </header>

        <main id="main">
          <section className="hero" id="hero">
            <video className="hero-video" autoPlay muted loop playsInline preload="metadata" poster="/assets/akabenzi-bbq-platter.jpg" aria-label="Akabenzi BBQ restaurant atmosphere and grill experience">
              <source src="/assets/akabenzi-bbq.mp4" type="video/mp4" />
              <img src="/assets/akabenzi-bbq-platter.jpg" alt="Akabenzi BBQ grilled meat platter" />
            </video>
            <div className="hero-shade" />
            <div className="hero-topline">
              <span>Ngong · Kiserian Road · Stage 46</span>
              <span>Open 24 hours</span>
            </div>
            <div className="hero-content">
              <p className="kicker">
                <span />
                {' '}
                Restaurant · Bar · Club
              </p>
              <h1>
                Fire, flavour
                <br />
                <em>&amp; good vibes.</em>
              </h1>
              <p className="hero-lede">A destination for generous platters, great drinks, music, and the kind of night that turns into a story.</p>
              <div className="hero-actions">
                <a className="button button-hot" href="#menu">
                  Explore the menu
                  {' '}
                  <span aria-hidden="true">↗</span>
                </a>
                <a className="hero-text-link" href="#visit">
                  Plan your visit
                  {' '}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
            <div className="hero-bottom">
              <div className="hero-badge">
                <strong>24</strong>
                <span>
                  hours
                  <br />
                  of flavour
                </span>
              </div>
              <p>
                Come hungry.
                <br />
                <strong>Leave satisfied.</strong>
              </p>
              <span className="hero-scroll">
                Scroll to discover
                <i />
              </span>
            </div>
          </section>

          <section className="service-strip" aria-label="Akabenzi service highlights">
            {serviceHighlights.map(service => (
              <div key={service.icon}>
                <span className="service-icon">{service.icon}</span>
                <strong>{service.title}</strong>
                <small>{service.note}</small>
              </div>
            ))}
          </section>

          <section className="experience-section section" id="experience">
            <div className="section-intro">
              <p className="eyebrow">01 / The experience</p>
              <h2>
                One place.
                <br />
                <em>Every kind of night.</em>
              </h2>
              <p>Akabenzi brings a full day and a full table together. Come for a family lunch, settle in by the fireplace, catch the game, or let the restaurant lead you toward the bar and club.</p>
              <a className="line-link" href="#spaces">
                See the spaces
                {' '}
                <span>→</span>
              </a>
            </div>
            <div className="experience-grid">
              <article className="experience-card card-dark">
                <span className="card-number">01</span>
                <h3>
                  Nyama
                  <br />
                  <em>Choma</em>
                </h3>
                <p>Slow-roasted, perfectly grilled, and packed with flavour. Our generous meat platters are made for sharing.</p>
                <span className="card-arrow">↗</span>
              </article>
              <article className="experience-card card-photo">
                <img src="/assets/akabenzi-bbq-platter.jpg" alt="A generous grilled meat platter with fries, sausages and onions" />
                <div>
                  <span>On the table</span>
                  <strong>Sumptuous platters</strong>
                </div>
              </article>
              <article className="experience-card card-olive">
                <span className="card-number">02</span>
                <h3>
                  Good drinks.
                  <br />
                  <em>Good music.</em>
                </h3>
                <p>Stay for the soundtrack, raise a glass, and let the evening find its own pace.</p>
                <span className="card-arrow">↗</span>
              </article>
            </div>
          </section>

          <section className="menu-section section" id="menu">
            <div className="section-heading">
              <div>
                <p className="eyebrow">02 / From the grill</p>
                <h2>
                  Pick your
                  <br />
                  <em>platter mood.</em>
                </h2>
              </div>
              <p>From smoky pork to tender goat, Akabenzi is built around fire, patience, and generous portions.</p>
            </div>
            <div className="menu-tabs" role="tablist" aria-label="Menu categories">
              {menuTabs.map(tab => (
                <button
                  key={tab.key}
                  className={`menu-tab${activeMenu === tab.key ? ' is-active' : ''}`}
                  type="button"
                  role="tab"
                  aria-selected={activeMenu === tab.key}
                  onClick={() => setActiveMenu(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="menu-panel" id="menu-panel" role="tabpanel">
              <div className="menu-feature">
                <span className="menu-label">{menu.label}</span>
                <h3>
                  {menu.titleLead}
                  <br />
                  <em>{menu.titleEm}</em>
                </h3>
                <p>{menu.copy}</p>
                <span className="menu-note">{menu.note}</span>
              </div>
              <div className="menu-image">
                <img src={menu.image} alt={menu.alt} />
              </div>
              <div className="menu-list">
                {menu.items.map((item, index) => (
                  <div key={item[0]}>
                    <span>{`0${index + 1}`}</span>
                    <strong>{item[0]}</strong>
                    <small>{item[1]}</small>
                  </div>
                ))}
              </div>
            </div>
            <p className="menu-disclaimer">Menus shift with the grill and the day. Ask your server about today’s cuts, sides, and specials.</p>
          </section>

          <section className="spaces-section section" id="spaces">
            <div className="section-heading">
              <div>
                <p className="eyebrow">03 / Find your corner</p>
                <h2>
                  Different moods.
                  <br />
                  <em>Same welcome.</em>
                </h2>
              </div>
              <p>Akabenzi has separate restaurant, bar, and club sections so everyone can find their version of a good time.</p>
            </div>
            <div className="spaces-grid">
              <article className="space-card restaurant">
                <div>
                  <span>01 / Restaurant</span>
                  <h3>
                    Come for
                    <br />
                    <em>the table.</em>
                  </h3>
                  <p>Family-friendly dining, warm service, and platters that do not need an introduction.</p>
                </div>
                <span className="space-arrow">↗</span>
              </article>
              <article className="space-card bar">
                <div>
                  <span>02 / Bar</span>
                  <h3>
                    Stay for
                    <br />
                    <em>the pour.</em>
                  </h3>
                  <p>Great cocktails, cold drinks, and a fireplace for the nights that deserve more time.</p>
                </div>
                <span className="space-arrow">↗</span>
              </article>
              <article className="space-card club">
                <div>
                  <span>03 / Club</span>
                  <h3>
                    Turn it
                    <br />
                    <em>up.</em>
                  </h3>
                  <p>Music, energy, and good vibes when the evening is ready to move.</p>
                </div>
                <span className="space-arrow">↗</span>
              </article>
            </div>
          </section>

          <section className="family-section section">
            <div className="family-image">
              <img src="/assets/akabenzi-bbq-interior.jpg" alt="Akabenzi BBQ dining room with warm lights and green wall details" />
              <span>Room to settle in</span>
            </div>
            <div className="family-copy">
              <p className="eyebrow">04 / For everyone</p>
              <h2>
                A place for
                <br />
                <em>the whole table.</em>
              </h2>
              <p>Bring the family, bring your friends, or bring the appetite you have been saving. With a beautiful garden and kids’ play area, Akabenzi is made for long lunches, easy evenings, and celebrations of every size.</p>
              <div className="family-points">
                <span>
                  <strong>Garden</strong>
                  <small>Beautiful outdoor space</small>
                </span>
                <span>
                  <strong>Kids’ play area</strong>
                  <small>Family-friendly by design</small>
                </span>
              </div>
              <a className="line-link" href="#visit">
                Plan your visit
                {' '}
                <span>→</span>
              </a>
            </div>
          </section>

          <section className="visit-section" id="visit">
            <div className="visit-copy">
              <p className="eyebrow eyebrow-light">05 / Make a plan</p>
              <h2>
                Open all day.
                <br />
                <em>Ready when you are.</em>
              </h2>
              <p>Find us on Ngong–Kiserian Road at Stage 46. Drop in for a plate, a drink, a warm seat by the fire, or a night that starts at dinner and keeps going.</p>
              <div className="visit-details">
                <div>
                  <span>Hours</span>
                  <strong>Open 24 hours</strong>
                </div>
                <div>
                  <span>Location</span>
                  <strong>
                    Ngong–Kiserian Road
                    <br />
                    Stage 46
                  </strong>
                </div>
              </div>
              <div className="visit-actions">
                <a className="button button-hot" href="https://www.google.com/maps/search/?api=1&query=Akabenzi%20BBQ%20Ngong%20Kiserian%20Road" target="_blank" rel="noreferrer">
                  Get directions
                  {' '}
                  <span aria-hidden="true">↗</span>
                </a>
                <button className="button button-outline" type="button" onClick={() => setReserveOpen(true)}>
                  Ask about a table
                  {' '}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
            <div className="visit-image">
              <img src="/assets/akabenzi-bbq-platter.jpg" alt="Akabenzi BBQ platter ready to share" />
              <div className="visit-stamp">
                FIRE
                <br />
                <span>FLAVOUR</span>
                <br />
                VIBES
              </div>
            </div>
          </section>

          <section className="reserve-section" id="reserve" hidden={!reserveOpen}>
            <div>
              <p className="eyebrow">Table enquiries</p>
              <h2>
                Bring your
                <br />
                <em>people.</em>
              </h2>
            </div>
            <form id="reserve-form" onSubmit={handleReserve}>
              <label htmlFor="reserve-name">Your name</label>
              <input
                ref={nameInputRef}
                id="reserve-name"
                name="name"
                required
                placeholder="Name"
                value={name}
                onChange={event => setName(event.target.value)}
              />
              <label htmlFor="reserve-contact">Phone or email</label>
              <input
                id="reserve-contact"
                name="contact"
                required
                placeholder="How should we reach you?"
                value={contact}
                onChange={event => setContact(event.target.value)}
              />
              <label htmlFor="reserve-note">Anything we should know?</label>
              <textarea
                id="reserve-note"
                name="note"
                rows={3}
                placeholder="Birthday, family lunch, late-night table…"
                value={note}
                onChange={event => setNote(event.target.value)}
              />
              <button className="button button-hot" type="submit">
                Send enquiry
                {' '}
                <span aria-hidden="true">↗</span>
              </button>
              <p id="reserve-message" role="status">{reserveMessage}</p>
            </form>
          </section>
        </main>

        <footer className="site-footer">
          <div className="footer-brand">
            <span className="brand-mark">
              A
              <span>•</span>
            </span>
            <strong>AKABENZI BBQ</strong>
          </div>
          <p>Restaurant · Bar · Club · Open 24 hours</p>
          <div className="footer-links">
            <a href="https://www.instagram.com/akabenzibbq/?hl=en" target="_blank" rel="noreferrer">Instagram ↗</a>
            <a href="#top">Back to top ↑</a>
          </div>
        </footer>
      </div>
      <div className={`toast${toast ? ' is-visible' : ''}`} role="status" aria-live="polite">{toast}</div>
    </>
  );
}
