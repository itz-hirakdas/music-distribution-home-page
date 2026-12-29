
import { Link } from 'react-router-dom'
import '../styles/Home.css'

const stores = [
  { name: 'Spotify', slug: 'spotify', initials: 'S' },
  { name: 'Apple Music', slug: 'applemusic', initials: 'A' },
  { name: 'YouTube Music', slug: 'youtubemusic', initials: 'YT' },
  { name: 'Amazon Music', slug: 'amazonmusic', initials: 'AM' },
  { name: 'JioSaavn', slug: null, initials: 'J' },
  { name: 'Deezer', slug: 'deezer', initials: 'D' },
  { name: 'TIDAL', slug: 'tidal', initials: 'T' },
  { name: 'SoundCloud', slug: 'soundcloud', initials: 'SC' },
  { name: 'Pandora', slug: 'pandora', initials: 'P' },
  { name: 'YouTube', slug: 'youtube', initials: 'YT' },
  { name: 'TikTok', slug: 'tiktok', initials: 'TT' },
  { name: 'Instagram', slug: 'instagram', initials: 'IG' },
  { name: 'Facebook', slug: 'facebook', initials: 'F' },
  { name: 'Shazam', slug: 'shazam', initials: 'SH' },
  { name: 'Audiomack', slug: 'audiomack', initials: 'A' },
  { name: 'Anghami', slug: null, initials: 'AN' },
  { name: 'Boomplay', slug: null, initials: 'B' },
  { name: 'Qobuz', slug: 'qobuz', initials: 'Q' },
]

const steps = [
  {
    number: '01',
    title: 'Upload your music',
    description: 'Add your song, cover artwork and release details. Your next release starts here.',
    icon: '↑',
  },
  {
    number: '02',
    title: 'Reach the world',
    description: 'We review your release and deliver it to your selected streaming platforms.',
    icon: '↗',
  },
  {
    number: '03',
    title: 'Earn royalties',
    description: 'Track your streams, understand your earnings and withdraw your royalties.',
    icon: '₹',
  },
]

const features = [
  {
    number: '01',
    title: 'Global distribution',
    description: 'Release singles, EPs and albums across major music platforms worldwide.',
  },
  {
    number: '02',
    title: 'Protect your rights',
    description: 'Keep ownership of your music and earn when videos use your songs.',
  },
  {
    number: '03',
    title: 'Transparent reports',
    description: 'Understand your streams and income by platform and individual track.',
  },
  {
    number: '04',
    title: 'Royalty splits',
    description: 'Share earnings with collaborators through our eligible paid plans.',
  },
]

const plans = [
  {
    name: 'Free',
    price: '₹0',
    period: 'Forever',
    share: '70%',
    description: 'Start your music journey.',
    features: ['Keep 70% of royalties', 'Release your music', 'Released under our label name'],
    popular: false,
  },
  {
    name: 'Artist',
    price: '₹999',
    period: '/ year',
    share: '80%',
    description: 'For independent artists.',
    features: ['Keep 80% of royalties', 'Your own label name', 'Professional distribution'],
    popular: false,
  },
  {
    name: 'Pro',
    price: '₹2,499',
    period: '/ year',
    share: '85%',
    description: 'For growing music careers.',
    features: ['Keep 85% of royalties', 'Your own label name', 'Advanced artist tools'],
    popular: true,
  },
  {
    name: 'Label',
    price: '₹4,999',
    period: '/ year',
    share: '90%',
    description: 'For teams and catalogues.',
    features: ['Keep 90% of royalties', 'Manage your catalogue', 'Built for music teams'],
    popular: false,
  },
]

const faqs = [
  {
    question: 'Do I keep the rights to my music?',
    answer: 'Yes. You own your songs and masters. We only distribute them.',
  },
  {
    question: 'How long until my song is live?',
    answer: 'We send releases to stores in 4–5 days on Free and 1–2 days on paid plans. Stores then add them on their own schedule.',
  },
  {
    question: 'What do I need to upload?',
    answer: 'A WAV audio file, 3000 × 3000 px cover art and your song details.',
  },
  {
    question: 'When can I withdraw?',
    answer: 'From ₹5,000 on Free, ₹2,000 on Artist and ₹1,000 on Pro and Label.',
  },
]

function PlatformItem({ store }) {
  return (
    <div className="ph-platform-logo">
      {store.slug ? (
        <img
          src={`https://cdn.simpleicons.org/${store.slug}`}
          alt=""
          aria-hidden="true"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
        />
      ) : (
        <span className="ph-platform-monogram" aria-hidden="true">
          {store.initials}
        </span>
      )}

      <span className="ph-platform-name">{store.name}</span>
    </div>
  )
}

/* NEW HERO VISUALS */

function HeroVisuals() {
  return (
    <div className="ph-hero-visuals" aria-hidden="true">

      {/* LEFT HOLOGRAPHIC CD */}
      <div className="ph-hero-cd-wrap">
        <div className="ph-hero-cd-string" />

        <div className="ph-hero-cd">
          <div className="ph-hero-cd-shine" />
          <div className="ph-hero-cd-center">
            <span>dR.</span>
          </div>
        </div>

        <span className="ph-visual-spark spark-one">✦</span>
        <span className="ph-visual-spark spark-two">✧</span>
      </div>

      {/* RIGHT MUSIC PLAYER */}
      <div className="ph-mini-player">

        <div className="ph-player-top">
          <span className="ph-player-dot" />
          NOW PLAYING
          <span className="ph-player-menu">•••</span>
        </div>

        <div className="ph-player-content">
          <div className="ph-player-art">
            <span>♪</span>
          </div>

          <div className="ph-player-info">
            <strong>Your Next Hit</strong>
            <span>Independent Artist</span>
          </div>
        </div>

        <div className="ph-player-controls">
          <span>Ⅱ</span>

          <div className="ph-player-progress">
            <span />
          </div>

          <span className="ph-player-time">2:48</span>
        </div>

        <div className="ph-player-wave">
          {Array.from({ length: 25 }, (_, i) => (
            <span
              key={i}
              style={{ '--bar': `${12 + ((i * 17) % 27)}px` }}
            />
          ))}
        </div>
      </div>

      {/* BACKGROUND SOUND WAVE */}
      <div className="ph-hero-wave">
        {Array.from({ length: 35 }, (_, i) => (
          <span
            key={i}
            style={{ '--bar': `${10 + ((i * 13) % 38)}px` }}
          />
        ))}
      </div>

      {/* GLOWING ORBS */}
      <div className="ph-hero-orb ph-orb-one" />
      <div className="ph-hero-orb ph-orb-two" />
      <div className="ph-hero-orb ph-orb-three" />

      {/* FLOATING MUSIC NOTES */}
      <span className="ph-floating-note note-one">♪</span>
      <span className="ph-floating-note note-two">♫</span>

    </div>
  )
}

export default function Home() {
  const firstRow = [...stores, ...stores]
  const reversedStores = [...stores].reverse()
  const secondRow = [...reversedStores, ...reversedStores]

  return (
    <main className="premium-home" id="top">

      {/* HERO */}
      <section className="ph-hero">

        <HeroVisuals />

        <div className="ph-hero-inner">

          <div className="ph-eyebrow">
            <span className="ph-live-dot" />
            YOUR MUSIC. YOUR RIGHTS. YOUR WORLD.
          </div>

          <h1>
            Your music deserves
            <br />
            <span>the whole world.</span>
          </h1>

          <p className="ph-hero-description">
            Release your music on Spotify, Apple Music, JioSaavn,
            YouTube Music and 150+ stores. Keep your rights and
            earn every time someone listens.
          </p>

          <div className="ph-hero-actions">
            <a className="ph-btn ph-btn-red" href="#start">
              Start selling free <span>↗</span>
            </a>

            <Link className="ph-btn ph-btn-white" to="/pricing">
              Explore pricing
            </Link>
          </div>

          <div className="ph-trust">
            <span>Made for independent artists</span>
            <span className="ph-trust-line" />
            <span>150+ music stores</span>
          </div>
        </div>

        <div className="ph-hero-decoration ph-decoration-one" />
        <div className="ph-hero-decoration ph-decoration-two" />

      </section>

      {/* ANIMATED MUSIC PLATFORMS */}
      <section className="ph-platform-section" aria-label="Music platforms">

        <p className="ph-platform-heading">
          ONE RELEASE. EVERYWHERE YOUR FANS LISTEN.
        </p>

        <div className="ph-marquee">
          <div className="ph-marquee-track ph-marquee-left">
            {firstRow.map((store, index) => (
              <PlatformItem
                store={store}
                key={`forward-${store.name}-${index}`}
              />
            ))}
          </div>
        </div>

        <div className="ph-marquee">
          <div className="ph-marquee-track ph-marquee-right">
            {secondRow.map((store, index) => (
              <PlatformItem
                store={store}
                key={`reverse-${store.name}-${index}`}
              />
            ))}
          </div>
        </div>

        <p className="ph-platform-note">
          Plus 150+ digital music stores and services worldwide.
        </p>

      </section>

      {/* MUSIC SHOWCASE */}
      <section className="ph-showcase" id="showcase">

        <div className="ph-showcase-copy">
          <span className="ph-section-label">YOUR MUSIC, EVERYWHERE</span>

          <h2>
            One upload.
            <br />
            <span>Endless possibilities.</span>
          </h2>

          <p>
            Your music should be easy to discover. Distribute your
            releases to the platforms your listeners already love.
          </p>

          <a href="#how-it-works" className="ph-text-link">
            Discover how it works <span>↗</span>
          </a>
        </div>

        <div className="ph-artwork-area">

          <div className="ph-artwork-card ph-artwork-back">
            <div className="ph-artwork-sun" />
            <div className="ph-artwork-hill hill-one" />
            <div className="ph-artwork-hill hill-two" />
          </div>

          <div className="ph-artwork-card ph-artwork-front">
            <div className="ph-artwork-sun" />
            <div className="ph-artwork-hill hill-one" />
            <div className="ph-artwork-hill hill-two" />

            <div className="ph-artwork-caption">
              <span>YOUR NEXT RELEASE</span>
              <strong>OUT NOW.</strong>
            </div>
          </div>

          <div className="ph-floating-tag">
            <span className="ph-tag-dot" />
            Distributed worldwide
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="ph-section" id="how-it-works">

        <div className="ph-section-heading">
          <div>
            <span className="ph-section-label">SIMPLE BY DESIGN</span>
            <h2>From your studio<br />to the world.</h2>
          </div>

          <p>
            Everything you need to get your music out there,
            without making the process complicated.
          </p>
        </div>

        <div className="ph-steps-grid">
          {steps.map((step) => (
            <article className="ph-step-card" key={step.number}>

              <div className="ph-step-top">
                <span className="ph-step-number">{step.number}</span>
                <span className="ph-step-icon">{step.icon}</span>
              </div>

              <h3>{step.title}</h3>
              <p>{step.description}</p>

              <div className="ph-step-bottom">
                dR. MUSIC DISTRIBUTION
              </div>

            </article>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="ph-feature-section">

        <div className="ph-section-heading">
          <div>
            <span className="ph-section-label">MORE THAN DISTRIBUTION</span>
            <h2>Everything your<br />music needs.</h2>
          </div>

          <p>
            Focus on creating great music. Get the tools to
            distribute, manage and grow your catalogue.
          </p>
        </div>

        <div className="ph-feature-grid">
          {features.map((feature) => (
            <article className="ph-feature-card" key={feature.number}>

              <span className="ph-feature-number">
                {feature.number}
              </span>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

              <span className="ph-feature-arrow">↗</span>

            </article>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="ph-section" id="pricing">

        <div className="ph-pricing-heading">
          <span className="ph-section-label">STRAIGHTFORWARD PRICING</span>

          <h2>
            Choose your stage.
            <br />
            Own your journey.
          </h2>

          <p>
            Start for free and upgrade when your music career grows.
          </p>
        </div>

        <div className="ph-pricing-grid">
          {plans.map((plan) => (
            <article
              className={`ph-price-card ${plan.popular ? 'ph-popular' : ''}`}
              key={plan.name}
            >

              {plan.popular && (
                <div className="ph-popular-label">
                  MOST POPULAR
                </div>
              )}

              <div className="ph-plan-name">{plan.name}</div>

              <p className="ph-plan-description">
                {plan.description}
              </p>

              <div className="ph-price">
                {plan.price}
                <small>{plan.period}</small>
              </div>

              <div className="ph-royalty">
                <strong>{plan.share}</strong>
                <span>royalties you keep</span>
              </div>

              <div className="ph-plan-divider" />

              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <span>✓</span> {feature}
                  </li>
                ))}
              </ul>

              <Link
                className={`ph-plan-button ${plan.popular ? 'red' : ''}`}
                to="/pricing"
              >
                Choose {plan.name} <span>↗</span>
              </Link>

            </article>
          ))}
        </div>

        <p className="ph-gst-note">
          Paid plans are billed yearly, plus 18% GST.
        </p>

        <div className="ph-center">
          <Link to="/pricing" className="ph-text-link">
            Compare all plans <span>↗</span>
          </Link>
        </div>

      </section>

      {/* FAQ */}
      <section className="ph-faq-section">

        <div className="ph-faq-intro">
          <span className="ph-section-label">GOT QUESTIONS?</span>

          <h2>
            Good things
            <br />
            start with clarity.
          </h2>

          <p>
            Here are some answers to help you get started.
          </p>
        </div>

        <div className="ph-faq-list">
          {faqs.map((faq, index) => (
            <details className="ph-faq" key={faq.question}>

              <summary>
                <span className="ph-faq-index">
                  {String(index + 1).padStart(2, '0')}
                </span>

                {faq.question}

                <span className="ph-faq-toggle">+</span>
              </summary>

              <p>{faq.answer}</p>

            </details>
          ))}
        </div>

      </section>

      {/* FINAL CTA */}
      <section className="ph-final-cta" id="start">

        <div className="ph-cta-decoration">dR.</div>

        <div className="ph-cta-content">

          <span className="ph-section-label">
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h2>
            Make music.
            <br />
            <span>Make it global.</span>
          </h2>

          <p>
            Your next release could reach someone anywhere in the world.
            Start sharing your sound today.
          </p>

          <a href="#top" className="ph-btn ph-btn-red">
            Start your journey <span>↗</span>
          </a>

        </div>
      </section>

    </main>
  )
}
