"use client"
import { useEffect, useState } from 'react'
import WhatsAppIcon from '../WhatsAppIcon'
import { PACKAGE_YEAR } from '../../data/annualPackages'
import { EntityPicker, QuoteItems, QuoteSheet } from './QuoteBuilder'
import { quoteText, useQuote } from './quote'

// The team's version of the builder: same items, plus editable prices, custom
// items, discount, GST, and a printable quote. Nothing is saved or sent to a
// server; the quote lives in this browser tab.
export default function TeamQuoteBuilder() {
  const quote = useQuote()
  const [client, setClient] = useState('')
  const [notes, setNotes] = useState('')
  const [today, setToday] = useState('')
  const [copied, setCopied] = useState('')

  useEffect(() => {
    setToday(new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }))
  }, [])

  const name = client.trim()
  const unpriced = quote.toQuote.length
  const ready = quote.chosen.length > 0 && unpriced === 0
  const message = [
    `*Annual compliance quote, ${PACKAGE_YEAR}*`,
    name ? `${name} (${quote.entity.name})` : quote.entity.name,
    '',
    quoteText(quote),
    ...(notes.trim() ? ['', notes.trim()] : []),
    '',
    'UpSquad',
  ].join('\n')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied('Copied')
    } catch {
      setCopied('Couldn’t copy. Use WhatsApp instead')
    }
    setTimeout(() => setCopied(''), 2500)
  }

  return (
    <div className="ap-root ap-team">
      <div className="ap-wrap">
        <div className="ap-noprint">
          <h1>Quote builder</h1>
          <p className="ap-sub">Tick the items, set the price and quantity, then send the quote.</p>
          <EntityPicker name="ap-team-entity" label="Business type" value={quote.entityId} onChange={quote.selectEntity} />
        </div>

        <div className="ap-builder">
          <div className="ap-noprint">
            <QuoteItems quote={quote} editPrices />
          </div>

          <div className="ap-builder-side">
            <div className="ap-fields ap-noprint">
              <label>
                Client name
                <input type="text" value={client} onChange={(e) => setClient(e.target.value)} />
              </label>
              <label>
                Discount (₹)
                <input
                  type="text"
                  inputMode="numeric"
                  value={quote.discount}
                  onChange={(e) => quote.setDiscount(e.target.value.replace(/[^\d]/g, '').slice(0, 8))}
                />
              </label>
              <label className="ap-field-wide">
                Notes on the quote
                <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} />
              </label>
              <label className="ap-field-check">
                <input type="checkbox" checked={quote.addGst} onChange={() => quote.setAddGst(!quote.addGst)} />
                Add 18% GST
              </label>
            </div>

            <QuoteSheet
              quote={quote}
              title={name || quote.entity.name}
              heading={
                <div className="ap-letterhead">
                  <strong>UpSquad</strong>
                  <span>Annual compliance quote<br />{today}</span>
                </div>
              }
              footer={
                <div className="ap-printnotes">
                  {name && <p>{quote.entity.name}</p>}
                  {notes.trim() && <p>{notes.trim()}</p>}
                  <p className="ap-printonly">WhatsApp +91 99952 66385 · hello@upsquadconnect.com</p>
                </div>
              }
            />

            <div className="ap-actions ap-noprint">
              {unpriced > 0 && (
                <p role="status">Set a price for {quote.toQuote.map((i) => i.title.trim() || 'your item').join(', ')} to send this quote.</p>
              )}
              <a
                className="ap-btn ap-btn-primary"
                aria-disabled={!ready}
                href={ready ? `https://wa.me/?text=${encodeURIComponent(message)}` : undefined}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="ap-wa" />
                Send on WhatsApp
              </a>
              <button type="button" className="ap-btn ap-btn-line" disabled={!ready} onClick={() => window.print()}>Save as PDF</button>
              <button type="button" className="ap-btn ap-btn-line" disabled={!ready} onClick={copy}>{copied || 'Copy text'}</button>
              <button type="button" className="ap-textbtn" onClick={quote.reset}>Reset items and prices</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
