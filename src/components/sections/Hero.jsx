import { hero, images } from '../../data/portfolioData'
import { Blob } from '../common/Blob'
import { Button } from '../common/Button'
import { Eyebrow } from '../common/Eyebrow'
import { Typewriter } from '../common/Typewriter'

export function Hero() {
  return (
    <header className="hero">
      <Blob className="blob-a" />
      <Blob className="blob-b" />
      <Blob className="blob-d" />

      <div className="wrap hero-grid">
        <div className="hero-content">
          <div className="badge-row hero-fade hero-fade--1">
            <Eyebrow showDot>{hero.badge}</Eyebrow>
          </div>

          <h1 className="headline">
            {hero.words.map((word, index) => (
              <span
                key={word}
                className={`word${word === hero.highlightWord ? ' pop' : ''}`}
                style={{ animationDelay: `${0.05 + index * 0.09}s` }}
              >
                {word}{' '}
              </span>
            ))}
          </h1>

          <p className="hero-role hero-fade hero-fade--2">
            <Typewriter words={hero.rotatingRoles} />
          </p>

          <p className="dek hero-fade hero-fade--3">
            Software engineer with <span className="hand shimmer-text">{hero.handHighlight}</span>{' '}
            {hero.bio}
          </p>

          <div className="hero-cta hero-fade hero-fade--4">
            {hero.ctas.map(({ label, href, variant }) => (
              <Button key={label} href={href} variant={variant}>
                {label}
              </Button>
            ))}
          </div>
        </div>

        <div className="hero-visual hero-fade hero-fade--2">
          <div className="hero-photo-ring" aria-hidden="true" />
          <div className="hero-photo-frame hero-photo-frame--graphic">
            <img
              src={images.hero}
              alt=""
              className="hero-photo"
              loading="eager"
              decoding="async"
              aria-hidden="true"
            />
          </div>
          <div className="hero-float-card">
            <span className="hero-float-card__num">{hero.highlightCard.value}</span>
            <span className="hero-float-card__label">{hero.highlightCard.label}</span>
          </div>
        </div>
      </div>

      <div className="scroll-cue hero-fade hero-fade--5" aria-hidden="true" />
    </header>
  )
}
