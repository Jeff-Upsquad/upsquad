'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import HeroMedia from '../landing/HeroMedia'
import { useLanguageGate } from '../../lib/useLanguageGate'
import { fetchLandingPage } from '../../lib/landingPageApi'

// The intro video is managed under the original partner-program landing page
// slug, so the admin keeps one source for the English and Malayalam cuts.
const VIDEO_SLUG = 'partner-program'

function PlayIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M12 3c2.5 2.6 3.7 5.7 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.7-3.7-9S9.5 5.6 12 3Z" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 18 18 6M6 6l12 12" />
    </svg>
  )
}

// A small, explainer-styled language picker. The shared LanguageGate is built
// for the main site's Tailwind theme and sits below the explainer's fixed bar,
// so this route gets its own panel using the same .ppe-modal shell as the
// virtual-office-hours popup.
function LanguagePicker({ languages, selectedCode, onSelect, onClose }) {
  const panelRef = useRef(null)
  const previouslyFocused = useRef(null)

  useEffect(() => {
    previouslyFocused.current = document.activeElement
    const panel = panelRef.current
    const focusables = panel?.querySelectorAll('button')
    const activeOption = panel?.querySelector('.ppe-lang-option.is-active')
    ;(activeOption || focusables?.[0])?.focus()

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (event) => {
      event.stopPropagation()

      if (event.key === 'Escape') {
        event.preventDefault()
        onClose?.()
        return
      }

      if (event.key === 'Tab' && focusables && focusables.length > 0) {
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      const prev = previouslyFocused.current
      if (prev && prev.isConnected && typeof prev.focus === 'function') {
        prev.focus()
      } else {
        // The hero's play overlay is unmounted while the picker is open, so the
        // original trigger is gone by the time we close. Put focus back on the
        // freshly mounted play button instead of dropping it to <body>.
        requestAnimationFrame(() => {
          document
            .querySelector('.ppe-video-card button[aria-label="Play hero video"]')
            ?.focus()
        })
      }
    }
  }, [onClose])

  return createPortal(
    <div
      className="ppe-modal"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose?.()
      }}
    >
      <div
        className="ppe-modal-panel ppe-lang-panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ppe-lang-title"
      >
        <header className="ppe-modal-head">
          <div className="ppe-modal-heading">
            <p className="ppe-modal-kicker">Watch the introduction</p>
            <h2 className="ppe-modal-title" id="ppe-lang-title">
              Choose your language
            </h2>
          </div>
          <button type="button" className="ppe-modal-close" onClick={onClose} aria-label="Close">
            <CloseIcon />
          </button>
        </header>

        <div className="ppe-modal-body ppe-lang-body">
          <p className="ppe-modal-lede">Pick a language to watch the video.</p>
          <ul className="ppe-lang-list">
            {languages.map((language) => {
              const active = language.code === selectedCode
              return (
                <li key={language.code}>
                  <button
                    type="button"
                    className={`ppe-lang-option${active ? ' is-active' : ''}`}
                    onClick={() => onSelect(language.code)}
                  >
                    <span className="ppe-lang-name">{language.name}</span>
                    <span className="ppe-lang-code">{language.code.toUpperCase()}</span>
                    {active ? <span className="ppe-lang-check">Selected</span> : null}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>,
    document.querySelector('.ppe-root') || document.body
  )
}

export default function HeroVideo({ video }) {
  const [media, setMedia] = useState({ languages: [], defaultLanguageCode: 'en' })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    fetchLandingPage(VIDEO_SLUG).then((data) => {
      if (!alive) return
      if (data) {
        setMedia({
          languages: data.languages || [],
          defaultLanguageCode: data.defaultLanguageCode || 'en',
        })
      }
      setLoading(false)
    })
    return () => {
      alive = false
    }
  }, [])

  const languages = media.languages.filter((language) => language.videoUrl)
  const {
    selected,
    selectedCode,
    gateOpen,
    setGateOpen,
    pendingPlay,
    requestPlay,
    onSelectLanguage,
    hasLangChooser,
  } = useLanguageGate({
    slug: VIDEO_SLUG,
    languages,
    defaultLanguageCode: media.defaultLanguageCode,
  })
  const closeGate = useCallback(() => setGateOpen(false), [setGateOpen])

  return (
    <section className="ppe-video" aria-labelledby="ppe-video-title">
      <p className="ppe-video-kicker">
        <span className="ppe-video-dot" aria-hidden="true" />
        {video.kicker}
      </p>
      <h2 className="ppe-video-title" id="ppe-video-title">
        {video.title}
      </h2>
      <p className="ppe-video-lede">{video.lede}</p>

      <div className="ppe-video-card">
        {languages.length > 0 ? (
          <HeroMedia
            videoUrl={selected?.videoUrl}
            previewUrl={languages[0]?.videoUrl}
            onRequestGate={requestPlay}
            autoPlay={pendingPlay}
            needsGate={languages.length > 1}
          />
        ) : (
          <div className="ppe-video-empty">
            <span className="ppe-video-empty-icon" aria-hidden="true">
              <PlayIcon />
            </span>
            <p className="ppe-video-empty-title">Program introduction</p>
            <p className="ppe-video-empty-text" role="status">
              {loading ? 'Loading video…' : 'Video coming soon.'}
            </p>
          </div>
        )}

        <div className="ppe-video-foot">
          <p className="ppe-video-caption">{video.caption}</p>
          {hasLangChooser ? (
            <button
              type="button"
              className="ppe-video-lang"
              onClick={() => setGateOpen(true)}
              aria-label="Change video language"
            >
              <GlobeIcon />
              {selected.name} · Change language
            </button>
          ) : null}
        </div>
      </div>

      {gateOpen ? (
        <LanguagePicker
          languages={languages}
          selectedCode={selectedCode}
          onSelect={onSelectLanguage}
          onClose={closeGate}
        />
      ) : null}
    </section>
  )
}
