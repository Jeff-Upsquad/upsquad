"use client"
import { useState } from 'react'
import {
  DEFAULT_ENTITY,
  GST_RATE,
  PACKAGE_YEAR,
  buildItems,
  getEntity,
  groupItems,
  hasPrice,
  itemAmount,
  itemsTotal,
} from '../../data/annualPackages'

export const WA_NUMBER = '919995266385'
export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`
export const unitName = (item) => (Number(item.qty) === 1 ? item.unit[0] : item.unit[1])

// All builder state: business type, item rows, and (team page only) the
// discount and GST.
export function useQuote() {
  const [entityId, setEntityId] = useState(DEFAULT_ENTITY)
  const [items, setItems] = useState(() => buildItems(getEntity(DEFAULT_ENTITY)))
  const [discount, setDiscount] = useState('')
  const [addGst, setAddGst] = useState(false)

  const selectEntity = (id) => {
    setEntityId(id)
    // Custom rows belong to the client, not the business type, so keep them.
    setItems((prev) => [...buildItems(getEntity(id)), ...prev.filter((i) => i.group === 'custom')])
  }
  const updateItem = (id, patch) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)))
  const addCustom = () =>
    setItems((prev) => [
      ...prev,
      { id: `custom-${Date.now()}`, group: 'custom', on: true, title: '', price: '', qty: 1, unit: ['unit', 'units'] },
    ])
  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id))
  const reset = () => {
    setItems(buildItems(getEntity(entityId)))
    setDiscount('')
    setAddGst(false)
  }

  const chosen = items.filter((i) => i.on)
  const subtotal = itemsTotal(items)
  const discountAmount = Math.min(Math.max(Math.round(Number(discount) || 0), 0), subtotal)
  const gst = addGst ? Math.round((subtotal - discountAmount) * GST_RATE) : 0

  return {
    entity: getEntity(entityId),
    entityId,
    selectEntity,
    items,
    updateItem,
    addCustom,
    removeItem,
    reset,
    chosen,
    toQuote: chosen.filter((i) => !hasPrice(i)),
    isOn: (id) => items.some((i) => i.id === id && i.on),
    subtotal,
    discount,
    setDiscount,
    discountAmount,
    addGst,
    setAddGst,
    gst,
    total: subtotal - discountAmount + gst,
  }
}

export const itemTitle = (i) => i.title.trim() || 'Other item'
const fullTitle = (i) => (i.includes ? `${itemTitle(i)} (${i.includes.toLowerCase()})` : itemTitle(i))

// The item list and totals as plain text, shared by both WhatsApp messages.
export function quoteText(quote) {
  const lines = groupItems(quote.chosen.filter(hasPrice)).flatMap((g, n) => [
    ...(n ? [''] : []),
    `*${g.title}*`,
    ...g.items.map(
      (i) => `- ${fullTitle(i)}: ${rupees(Number(i.price))} x ${Number(i.qty) || 0} ${unitName(i)} = ${rupees(itemAmount(i))}`
    ),
  ])
  if (quote.discountAmount || quote.gst) lines.push('', `Subtotal: ${rupees(quote.subtotal)}`)
  if (quote.discountAmount) lines.push(`Discount: -${rupees(quote.discountAmount)}`)
  if (quote.gst) lines.push(`GST 18%: ${rupees(quote.gst)}`)
  lines.push('', `Total: ${rupees(quote.total)}${quote.gst ? '' : ' (excluding GST)'}`)
  return lines.join('\n')
}

export function customerWaLink(quote) {
  const text = [
    `Hi UpSquad, I'd like this annual package for my ${quote.entity.name} (${PACKAGE_YEAR}).`,
    '',
    quoteText(quote),
    ...(quote.toQuote.length ? ['', `Please also quote: ${quote.toQuote.map(itemTitle).join(', ')}`] : []),
  ].join('\n')
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
}
