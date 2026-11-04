'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import FeatureSection from './FeatureSection'
import Accordion from './Accordion'
import Testimonials from './Testimonials'
import CtaSection from './CtaSection'
import Reveal from './Reveal'
import CountUp from './CountUp'
import { ArrowRightIcon, ShieldIcon, EyeIcon, SparkIcon, ClockIcon, CheckIcon, CardsIcon, MailIcon } from './Icons'
import { steps } from '../data/features'
import { homeFaqItems } from '../data/faq'
import { marketGroups } from '../data/markets'
import MarketIcon from './MarketIcons'

// Section 3 - the AI trading tools (strategies, analysis, auto/manual)
const tradingTools = [
  {
    icon: SparkIcon,
    title: 'AI Trading Strategies',
    text: 'The engine applies adaptive, data-driven strategies across crypto, forex, stocks and commodities - refreshing them as markets change.',
  },
  {
    icon: EyeIcon,
    title: 'AI Trading Analysis',
    text: 'Round-the-clock analysis of price movements, trends and volume turns dense market data into clear, actionable insights.',
  },
  {
    icon: ClockIcon,
    title: 'Auto and Manual Trading',
    text: 'Go hands-free with copy trading, or trade manually with clear signals. You choose the pace and the style that suits you.',
  },
]

// Section 8 - why traders choose Gem Wealthholm
const whyTrade = [
  {
    icon: ClockIcon,
    title: 'Save hours every day',
    text: 'The engine does the watching and the number-crunching - you review in minutes, not hours.',
  },
  {
    icon: EyeIcon,
    title: 'Built for every experience level',
    text: 'Plain-language explanations and a clean workspace, whether you are new to trading or seasoned.',
  },
  {
    icon: CheckIcon,
    title: 'Decisions grounded in data',
    text: 'Trade ideas are based on price data and patterns - not gut feel or headlines.',
  },
  {
    icon: SparkIcon,
    title: 'Works on any device',
    text: 'No downloads. Run the platform in any browser on your phone, tablet or laptop.',
  },
]

// Section 9 - benefits (homepage-only set, kept distinct from the
// other sections' cards)
const homeBenefits = [
  {
    icon: SparkIcon,
    title: 'Fresh ideas every day',
    text: 'New trade opportunities surface daily across crypto, forex, stocks and commodities.',
  },
  {
    icon: EyeIcon,
    title: 'One clean dashboard',
    text: 'Your balance, open trades and results on a single screen - nothing buried in menus.',
  },
  {
    icon: CardsIcon,
    title: 'Simple deposits and withdrawals',
    text: 'Deposit from $250 by card or crypto, and withdraw whenever you like.',
  },
  {
    icon: CheckIcon,
    title: 'No hidden charges',
    text: 'Opening an account is free, and any costs are shown clearly before you commit.',
  },
  {
    icon: ClockIcon,
    title: 'Around-the-clock coverage',
    text: 'The engine keeps watch day and night, so you never miss a market move.',
  },
  {
    icon: MailIcon,
    title: 'Dedicated support',
    text: 'Real people, real answers - whenever you need a hand.',
  },
]

const compareRows = [
  { label: 'Market watching', manual: 'A few hours a day', gem: '24/7' },
  { label: 'Markets covered', manual: 'Usually one or two', gem: 'Crypto, forex, stocks, commodities' },
  { label: 'Decision basis', manual: 'Gut feel and news', gem: 'Price data and patterns' },
  { label: 'Emotional bias', manual: 'High', gem: 'Reduced' },
  { label: 'Time needed', manual: 'Hours of research', gem: 'Minutes to review signals' },
  { label: 'Final decision', manual: 'You', gem: 'Still you' },
]

/**
 * Below-the-fold home content. Renders after the first paint so the
 * hero (the LCP element) commits without waiting for the whole
 * below-fold tree (server-renders as null, hydrates, then appears
 * after a rAF - the .main--home guard keeps the footer out of view).
 */
export default function DeferredHomeBody() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const raf = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(raf)
  }, [])

  if (!ready) return null

  return (
    <>
      {/* Stats */}
      <section className="stats-band" aria-label="Platform statistics">
        <div className="container">
          <Reveal>
            <div className="stats-band__grid">
              <div className="stats-band__cell">
                <div className="stats-band__value">
                  <CountUp to={24} />
                  <em>/7</em>
                </div>
                <div className="stats-band__label">Monitoring</div>
              </div>
              <div className="stats-band__cell">
                <div className="stats-band__value">
                  <CountUp to={65} />
                  <em>+</em>
                </div>
                <div className="stats-band__label">Markets covered</div>
              </div>
              <div className="stats-band__cell">
                <div className="stats-band__value">
                  <CountUp to={100} />
                  <em>%</em>
                </div>
                <div className="stats-band__label">Encrypted channels</div>
              </div>
              <div className="stats-band__cell">
                <div className="stats-band__value">
                  <CountUp to={99.9} decimals={1} />
                  <em>%</em>
                </div>
                <div className="stats-band__label">Platform uptime</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2 - What is Gem Wealthholm */}
      <FeatureSection
        paper
        eyebrow="What is Gem Wealthholm"
        title={
          <>
            What Is <mark>Gem Wealthholm?</mark>
          </>
        }
        intro="Gem Wealthholm is an online trading platform built for traders everywhere."
        paragraphs={[
          'It uses artificial intelligence to scan crypto, forex, stock and commodity markets, then shows you trade ideas based on real price data. You choose what to act on.',
          'There is no app to download, and you can open an account from $250. The platform keeps watch around the clock and presents every insight in plain language.',
        ]}
        bullets={[
          'Real-time scanning of huge volumes of information',
          'Adaptive models that refresh with new data',
          'Insights presented in plain language',
        ]}
        image="/images/The AI engine for market insights.webp"
        imageAlt="Gem Wealthholm AI engine dashboard showing live market analysis and trading signals"
      />

      {/* 3 - AI trading tools */}
      <section className="section section--rule">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">AI Trading Tools</p>
                <h2 className="title">
                  Gem Wealthholm <mark>AI Trading Tools</mark>
                </h2>
              </div>
              <p className="section-intro">
                Three tools that work together to keep you informed and in
                control.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="grid-3">
              {tradingTools.map((tool) => {
                const Icon = tool.icon
                return (
                  <article className="value-card" key={tool.title}>
                    <span className="value-card__icon">
                      <Icon />
                    </span>
                    <h3 className="value-card__title">{tool.title}</h3>
                    <p className="value-card__text">{tool.text}</p>
                  </article>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4 - Get started */}
      <section className="section section--rule">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">How it works</p>
                <h2 className="title">
                  Get Started in <mark>Simple Steps</mark>
                </h2>
              </div>
              <p className="section-intro">
                From sign-up to your first withdrawal - no complex setup, no
                jargon.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="grid-4">
              {steps.map((item) => (
                <article className="intel-card" key={item.step}>
                  <span className="intel-card__step" aria-hidden="true">
                    STEP {item.step}
                  </span>
                  <h3 className="intel-card__title">{item.title}</h3>
                  <p className="intel-card__text">{item.text}</p>
                </article>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <div className="feature__cta-row">
              <a href="#join" className="btn btn--ink">
                Start Step 1 Now
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5 - Markets */}
      <section className="section section--rule">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Markets</p>
                <h2 className="title">
                  One Platform, <mark>Four Markets</mark>
                </h2>
              </div>
              <p className="section-intro">
                The engine watches crypto, forex, stocks and commodities
                around the clock - signals surface the moment meaningful
                movement appears.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="grid-4">
              {marketGroups.map((group) => (
                <article className="market-group-card" key={group.name}>
                  <h3 className="market-group-card__title">{group.name}</h3>
                  <p className="market-group-card__text">{group.text}</p>
                  <div className="market-group-card__symbols">
                    {group.symbols.map((symbol) => (
                      <span className="market-chip" key={symbol}>
                        <MarketIcon symbol={symbol} />
                        {symbol}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6 - Build daily profit */}
      <section className="section section--rule section--paper">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Daily opportunities</p>
                <h2 className="title">
                  Build Daily Profit with Gem Wealthholm{' '}
                  <mark>Crypto Trading Platform</mark>
                </h2>
              </div>
              <p className="section-intro">
                The platform scans crypto markets around the clock and
                surfaces opportunities as they appear - so you can build your
                routine around fresh daily signals.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="grid-3">
              {[
                {
                  icon: ClockIcon,
                  title: 'Daily market scans',
                  text: 'The engine reviews price movements every minute, day and night.',
                },
                {
                  icon: EyeIcon,
                  title: 'Signals with clear reasoning',
                  text: 'Every idea comes with the data behind it - never a blind guess.',
                },
                {
                  icon: CheckIcon,
                  title: 'Build your routine',
                  text: 'Review signals when it suits you and trade on your own schedule.',
                },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <article className="value-card" key={item.title}>
                    <span className="value-card__icon">
                      <Icon />
                    </span>
                    <h3 className="value-card__title">{item.title}</h3>
                    <p className="value-card__text">{item.text}</p>
                  </article>
                )
              })}
            </div>
          </Reveal>
          <Reveal>
            <div className="profit__actions profit__actions--center">
              <a href="#join" className="btn btn--ink">
                Start Trading Today
                <ArrowRightIcon />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7 - Join Gem Wealthholm Trading */}
      <CtaSection
        eyebrow="Join now"
        title={
          <>
            Join <mark>Gem Wealthholm</mark> Trading
          </>
        }
        text="Opening an account is free and takes a couple of minutes. From there, the platform does the heavy lifting."
        ghostWord="JOIN"
      />

      {/* 8 - Why trade with Gem Wealthholm */}
      <section className="section section--rule">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Why Gem Wealthholm</p>
                <h2 className="title">
                  Why Trade with <mark>Gem Wealthholm?</mark>
                </h2>
              </div>
              <p className="section-intro">
                A platform built for clarity - whatever your experience level.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="grid-4">
              {whyTrade.map((item) => {
                const Icon = item.icon
                return (
                  <article className="value-card" key={item.title}>
                    <span className="value-card__icon">
                      <Icon />
                    </span>
                    <h3 className="value-card__title">{item.title}</h3>
                    <p className="value-card__text">{item.text}</p>
                  </article>
                )
              })}
            </div>
          </Reveal>
          <Reveal>
            <p className="section-note">
              That is why traders around the world choose Gem Wealthholm - a
              platform built for clarity, not complexity.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 9 - Benefits of Gem Wealthholm */}
      <section className="section section--rule section--paper">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Benefits</p>
                <h2 className="title">
                  Benefits of <mark>Gem Wealthholm</mark>
                </h2>
              </div>
              <p className="section-intro">
                A focused toolkit that supports your judgement - artificial
                intelligence never replaces it.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="grid-3">
              {homeBenefits.map((benefit) => {
                const Icon = benefit.icon
                return (
                  <article className="value-card" key={benefit.title}>
                    <span className="value-card__icon">
                      <Icon />
                    </span>
                    <h3 className="value-card__title">{benefit.title}</h3>
                    <p className="value-card__text">{benefit.text}</p>
                  </article>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* AI vs manual trading */}
      <section className="section section--rule">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Comparison</p>
                <h2 className="title">
                  AI-Assisted Trading vs <mark>Doing It All Yourself</mark>
                </h2>
              </div>
              <p className="section-intro">
                The engine handles the watching and the number-crunching - the
                final call always stays with you.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="compare">
              <div className="compare__row compare__row--head">
                <span className="compare__label" aria-hidden="true" />
                <span className="compare__cell">Manual Trading</span>
                <span className="compare__cell compare__cell--gem">Gem Wealthholm</span>
              </div>
              {compareRows.map((row) => (
                <div className="compare__row" key={row.label}>
                  <span className="compare__label">{row.label}</span>
                  <span className="compare__cell">{row.manual}</span>
                  <span className="compare__cell compare__cell--gem">{row.gem}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Is Gem Wealthholm safe */}
      <FeatureSection
        eyebrow="Safety"
        title={
          <>
            Is Gem Wealthholm <mark>Safe</mark> to Use?
          </>
        }
        intro="We know trust matters before you sign up. Here is how we protect you:"
        paragraphs={[
          'Gem Wealthholm puts honesty first. Trading always carries risk, and we will never promise guaranteed profits.',
          'Clear terms, a full risk disclosure and encrypted channels are the foundation - everything else is built on top of them.',
        ]}
        bullets={[
          'Encrypted data - protected with SSL encryption',
          'Secure accounts - login protection keeps your account private',
          'Clear terms - no hidden fees, easy-to-find policies',
          'You stay in control - the AI suggests, you decide',
        ]}
        image="/images/Clear analytics without emotion.webp"
        imageAlt="Gem Wealthholm digital investment analytics and market performance charts"
        cta={{ to: '#join', label: 'Open My Free Account' }}
      />

      {/* Voices */}
      <section className="section section--rule">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Voices</p>
                <h2 className="title">
                  What our <mark>users say</mark>
                </h2>
              </div>
              <p className="section-intro">
                Clarity, structure, and round-the-clock insight - in their
                words.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <Testimonials limit={4} />
          </Reveal>
          <Reveal>
            <Link className="link-arrow feature__cta" href="/reviews">
              Read all reviews
              <ArrowRightIcon />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--rule section--paper">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">FAQ</p>
                <h2 className="title">
                  Frequently asked <mark>questions</mark>
                </h2>
              </div>
              <p className="section-intro">
                Quick answers to the questions we hear most often.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <Accordion items={homeFaqItems.slice(0, 6)} defaultOpen={-1} />
          </Reveal>
          <Reveal>
            <Link className="link-arrow feature__cta" href="/faqs">
              Read the full FAQ
              <ArrowRightIcon />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaSection
        center
        title={
          <>
            Ready to Try a <mark>Smarter</mark> AI Trading Platform?
          </>
        }
        text="Join Gem Wealthholm today. Sign up for free and let AI do the heavy market research for you."
      />
    </>
  )
}
