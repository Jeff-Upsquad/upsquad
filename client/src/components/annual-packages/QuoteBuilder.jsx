"use client"
import { ENTITIES, PACKAGE_YEAR, groupItems, hasPrice, itemAmount, itemsTotal, startingTotal } from '../../data/annualPackages'
import { itemTitle, rupees, unitName } from './quote'

const MAX_QTY = 999
const digits = (value) => value.replace(/[^\d]/g, '')

export function EntityPicker({ value, onChange, name, label }) {
  return (
    <fieldset className="ap-picker">
      <legend>{label}</legend>
      <div className="ap-picker-options">
        {ENTITIES.map((e) => (
          <label key={e.id} className={e.id === value ? 'is-active' : undefined}>
            <input type="radio" name={name} value={e.id} checked={e.id === value} onChange={() => onChange(e.id)} />
            <span>{e.short}</span>
            <span className="ap-picker-price">{rupees(startingTotal(e))}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Quantity({ item, name, onChange }) {
  const qty = Number(item.qty) || 0
  const set = (n) => onChange({ qty: Math.min(Math.max(n, 1), MAX_QTY) })
  return (
    <div className="ap-qty">
      <div className="ap-stepper" role="group" aria-label={`Quantity for ${name}`}>
        <button type="button" aria-label="Decrease" disabled={qty <= 1} onClick={() => set(qty - 1)}>−</button>
        <input
          type="text"
          inputMode="numeric"
          aria-label={`Quantity for ${name}`}
          value={item.qty}
          onChange={(e) => onChange({ qty: digits(e.target.value).slice(0, 3) })}
          onBlur={() => set(qty)}
        />
        <button type="button" aria-label="Increase" disabled={qty >= MAX_QTY} onClick={() => set(qty + 1)}>+</button>
      </div>
      <span>{unitName(item)}</span>
    </div>
  )
}

function ItemRow({ item, quote, editPrices }) {
  const change = (patch) => quote.updateItem(item.id, patch)
  const custom = item.group === 'custom'
  const name = item.title || 'custom item'
  return (
    <li className={item.on ? 'is-on' : undefined}>
      <div className="ap-item-name">
        <input
          type="checkbox"
          id={`ap-${item.id}`}
          aria-label={custom ? `Include ${name}` : undefined}
          checked={item.on}
          onChange={() => change({ on: !item.on })}
        />
        {custom ? (
          <div className="ap-item-custom">
            <input
              type="text"
              aria-label="Item name"
              placeholder="Item name"
              value={item.title}
              onChange={(e) => change({ title: e.target.value })}
            />
            <button type="button" onClick={() => quote.removeItem(item.id)}>Remove</button>
          </div>
        ) : (
          <label htmlFor={`ap-${item.id}`}>
            <strong>{item.title}</strong>
            {item.includes && <span className="ap-includes">{item.includes}</span>}
            {item.detail && <span>{item.detail}</span>}
          </label>
        )}
      </div>

      <div className="ap-item-rate">
        {editPrices ? (
          <label className="ap-price-input">
            <span>₹</span>
            <input
              type="text"
              inputMode="numeric"
              aria-label={`Price for ${name}`}
              placeholder="Price"
              value={item.price ?? ''}
              onChange={(e) => change({ price: digits(e.target.value).slice(0, 8), on: true })}
            />
          </label>
        ) : hasPrice(item) ? (
          <span>{rupees(item.price)}<em>/{item.unit[0]}</em></span>
        ) : (
          <span className="ap-muted">On quote</span>
        )}
      </div>

      {item.on ? <Quantity item={item} name={name} onChange={change} /> : <div className="ap-qty" />}

      <div className="ap-item-amount">
        {item.on && (hasPrice(item) ? rupees(itemAmount(item)) : <span className="ap-muted">To quote</span>)}
      </div>
    </li>
  )
}

export function QuoteItems({ quote, editPrices = false }) {
  const group = (g) => quote.items.filter((i) => i.group === g)
  const rows = (list) => (
    <ul className="ap-items">
      {list.map((i) => <ItemRow key={i.id} item={i} quote={quote} editPrices={editPrices} />)}
    </ul>
  )
  return (
    <div className="ap-builder-items">
      {groupItems(group('package')).map((g) => (
        <section key={g.id}>
          <h3>{g.title}</h3>
          {rows(g.items)}
        </section>
      ))}
      <h3>Extras, if they apply</h3>
      {rows(group('extra'))}
      {editPrices && (
        <>
          <h3>Your own items</h3>
          {group('custom').length > 0 && rows(group('custom'))}
          <button type="button" className="ap-btn ap-btn-line" onClick={quote.addCustom}>Add an item</button>
        </>
      )}
      {/* Small screens only: the sheet sits below the list, so keep the total in view. */}
      <a className="ap-total-bar" href="#ap-quote">
        <strong>{rupees(quote.total)}</strong>
        <span>View quote</span>
      </a>
    </div>
  )
}

export function QuoteSheet({ quote, title, heading, children, footer }) {
  const { entity, chosen, subtotal, discountAmount, gst, total, toQuote } = quote
  const adjusted = discountAmount > 0 || gst > 0
  return (
    <article id="ap-quote" className="ap-sheet" aria-label="Your quote">
      {heading}
      <header className="ap-sheet-head">
        <h2>{title || entity.name}</h2>
        <span>{PACKAGE_YEAR}</span>
      </header>
      {chosen.length === 0 ? (
        <p className="ap-empty">Tick an item to start the quote.</p>
      ) : (
        <div className="ap-lines">
          {groupItems(chosen).map((g) => (
            <section key={g.id}>
              <h3>
                {g.title}
                {g.items.length > 1 && <span>{rupees(itemsTotal(g.items))}</span>}
              </h3>
              <ul>
                {g.items.map((i) => (
                  <li key={i.id}>
                    <span>
                      {itemTitle(i)}
                      {i.includes && <em>{i.includes}</em>}
                      <em>
                        {hasPrice(i) ? `${rupees(Number(i.price))} × ` : ''}
                        {Number(i.qty) || 0} {unitName(i)}
                      </em>
                    </span>
                    <span>{hasPrice(i) ? rupees(itemAmount(i)) : 'To quote'}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
      {adjusted && (
        <dl className="ap-adjust">
          <div><dt>Subtotal</dt><dd>{rupees(subtotal)}</dd></div>
          {discountAmount > 0 && <div><dt>Discount</dt><dd>−{rupees(discountAmount)}</dd></div>}
          {gst > 0 && <div><dt>GST 18%</dt><dd>{rupees(gst)}</dd></div>}
        </dl>
      )}
      <div className="ap-total">
        <span>
          Total for the year
          <em>
            {gst > 0 ? 'Including GST' : 'Excluding GST'}
            {toQuote.length > 0 && `, plus ${toQuote.length} to quote`}
          </em>
        </span>
        <strong aria-live="polite">{rupees(total)}</strong>
      </div>
      {footer}
      {children && <div className="ap-sheet-cta">{children}</div>}
    </article>
  )
}
