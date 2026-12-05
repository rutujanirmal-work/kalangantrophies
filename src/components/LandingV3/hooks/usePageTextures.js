import { useEffect, useState } from 'react'
import { CanvasTexture, LinearFilter, SRGBColorSpace } from 'three'
import { CATALOGUE_DETAILS, V3_CATALOGUE, V3_PAGES, priceLabel } from '../constants/catalogueContent'

// Every page of the book is drawn on a canvas once, then used as a texture.
// Leaf 0 is the cover: leather outside, product 1's photo inside.
// Leaf k (1…8): product k's name, price and details on the front, product k+1's photo on the back.
// Back faces are drawn mirrored, because a turned page is seen from behind.
const PX_W = 990
const PX_H = 1200
const PAPER = '#fbf8f1'
const INK = '#1b1a17'
const MUTED = '#1b1a17' // secondary text: black too, for easy reading
const BRASS = '#a8792c'
const GOLD = '#d8b46a'
const LEATHER = '#2a2620'
const SERIF = '"Instrument Serif", Georgia, serif'
const SANS = '"Plus Jakarta Sans Variable", Mukta, "Segoe UI", sans-serif'
const pad = (n) => String(n).padStart(2, '0')

// Pages are drawn in PX_W × PX_H units, then stored at `scale` so one texture pixel is about
// one screen pixel. That keeps the text as sharp as normal page text (no blurry downscaling).
function canvas(scale) {
  const c = document.createElement('canvas')
  c.width = Math.round(PX_W * scale)
  c.height = Math.round(PX_H * scale)
  c.getContext('2d').scale(scale, scale)
  return c
}

// How many texture pixels a page needs on this screen
function pageScale() {
  const w = window.innerWidth
  const h = window.innerHeight
  const ratio = PX_W / PX_H
  const pageCss = w / h < 0.9 ? w * 0.95 : Math.min((h - 170) * ratio, w * 0.48)
  const px = pageCss * Math.min(window.devicePixelRatio || 1, 2)
  return Math.min(2, Math.max(0.6, px / PX_W))
}

// Paper with a soft shadow along the spine edge ('left' for right-hand pages)
function paper(ctx, spine) {
  ctx.fillStyle = PAPER
  ctx.fillRect(0, 0, PX_W, PX_H)
  const g = spine === 'left' ? ctx.createLinearGradient(0, 0, 90, 0) : ctx.createLinearGradient(PX_W, 0, PX_W - 90, 0)
  g.addColorStop(0, 'rgba(90, 70, 30, 0.22)')
  g.addColorStop(1, 'rgba(90, 70, 30, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, PX_W, PX_H)
}

// Word-wrap `text` into lines no wider than `max`
function wrap(ctx, text, max) {
  const lines = []
  let line = ''
  for (const word of text.split(' ')) {
    const test = line ? `${line} ${word}` : word
    if (ctx.measureText(test).width > max && line) {
      lines.push(line)
      line = word
    } else line = test
  }
  if (line) lines.push(line)
  return lines
}

function spaced(ctx, text, x, y, spacing) {
  ctx.letterSpacing = `${spacing}px`
  ctx.fillText(text, x, y)
  ctx.letterSpacing = '0px'
}

function drawCover(c) {
  const ctx = c.getContext('2d')
  const { cover } = V3_CATALOGUE
  ctx.fillStyle = LEATHER
  ctx.fillRect(0, 0, PX_W, PX_H)
  // leather grain
  for (let i = 0; i < 9000; i++) {
    ctx.fillStyle = `rgba(${Math.random() < 0.5 ? '255,240,210' : '0,0,0'}, ${Math.random() * 0.05})`
    ctx.fillRect(Math.random() * PX_W, Math.random() * PX_H, 2, 2)
  }
  const light = ctx.createRadialGradient(PX_W * 0.3, PX_H * 0.2, 50, PX_W * 0.5, PX_H * 0.5, PX_H * 0.8)
  light.addColorStop(0, 'rgba(255,235,200,0.10)')
  light.addColorStop(1, 'rgba(0,0,0,0.25)')
  ctx.fillStyle = light
  ctx.fillRect(0, 0, PX_W, PX_H)
  // gold double frame
  ctx.strokeStyle = GOLD
  ctx.lineWidth = 3
  ctx.strokeRect(60, 60, PX_W - 120, PX_H - 120)
  ctx.lineWidth = 1.5
  ctx.strokeRect(78, 78, PX_W - 156, PX_H - 156)

  ctx.textAlign = 'center'
  ctx.fillStyle = GOLD
  ctx.font = `600 22px ${SANS}`
  spaced(ctx, 'EST. NIGDI', PX_W / 2, 230, 8)
  ctx.font = `150px ${SERIF}`
  ctx.fillText(cover.title, PX_W / 2, 560)
  ctx.font = `italic 96px ${SERIF}`
  ctx.fillText(cover.subtitle, PX_W / 2, 670)
  ctx.fillRect(PX_W / 2 - 60, 730, 120, 2)
  ctx.font = `500 22px ${SANS}`
  spaced(ctx, cover.line.toUpperCase(), PX_W / 2, 800, 3)
  ctx.font = `italic 34px ${SERIF}`
  ctx.fillText(cover.place, PX_W / 2, 1040)
}

// A product photo filling the page, with a caption under it
function drawPhoto(c, page, i, insideCover) {
  const ctx = c.getContext('2d')
  ctx.translate(PX_W, 0)
  ctx.scale(-1, 1) // seen from behind
  paper(ctx, 'right')
  let m = 0
  if (insideCover) {
    // inside of the cover: leather edge around a pasted-in page
    m = 26
    ctx.fillStyle = LEATHER
    ctx.fillRect(0, 0, PX_W, PX_H)
    ctx.fillStyle = PAPER
    ctx.fillRect(m, m, PX_W - m * 2, PX_H - m * 2)
  }
  const size = PX_W - 120 - m * 2
  const x = 60 + m
  const y = 90 + m
  const img = page.img
  const s = Math.min(img.width, img.height)
  ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, x, y, size, size)
  ctx.strokeStyle = 'rgba(27,26,23,0.12)'
  ctx.lineWidth = 2
  ctx.strokeRect(x, y, size, size)

  ctx.textAlign = 'left'
  ctx.fillStyle = BRASS
  ctx.font = `600 22px ${SANS}`
  spaced(ctx, `FIG. ${pad(i + 1)}`, x, y + size + 70, 5)
  ctx.fillStyle = INK
  ctx.font = `italic 52px ${SERIF}`
  ctx.fillText(page.name, x, y + size + 135)
}

// The product's name and note
function drawText(c, page, i) {
  const ctx = c.getContext('2d')
  paper(ctx, 'left')
  const x = 100
  const right = PX_W - 80
  const max = right - x
  ctx.textAlign = 'left'
  ctx.fillStyle = MUTED
  ctx.font = `500 19px ${SANS}`
  spaced(ctx, 'KALANGAN CATALOGUE', x, 96, 5)
  ctx.textAlign = 'right'
  ctx.fillText(`${pad(i + 1)} / ${pad(V3_PAGES.length)}`, right, 96)

  // big faint number behind the heading
  ctx.fillStyle = 'rgba(168,121,44,0.11)'
  ctx.font = `250px ${SERIF}`
  ctx.fillText(pad(i + 1), right + 8, 330)

  ctx.textAlign = 'left'
  ctx.fillStyle = BRASS
  ctx.font = `600 22px ${SANS}`
  spaced(ctx, page.group.toUpperCase(), x, 196, 6)

  ctx.fillStyle = INK
  ctx.font = `78px ${SERIF}`
  let y = 274
  for (const line of wrap(ctx, page.name, max - 60)) {
    ctx.fillText(line, x, y)
    y += 76
  }

  ctx.fillStyle = MUTED
  ctx.font = `500 28px ${SANS}`
  y -= 8
  for (const line of wrap(ctx, page.note, max)) {
    ctx.fillText(line, x, y)
    y += 40
  }

  // Price
  y += 92
  ctx.fillStyle = MUTED
  ctx.font = `600 19px ${SANS}`
  spaced(ctx, 'FROM', x, y - 50, 5)
  ctx.fillStyle = BRASS
  ctx.font = `84px ${SERIF}`
  const price = priceLabel(page)
  ctx.fillText(price, x - 2, y + 14)
  const pw = ctx.measureText(price).width
  ctx.fillStyle = MUTED
  ctx.font = `500 26px ${SANS}`
  ctx.fillText(`/ ${page.unit}`, x + pw + 14, y + 12)

  // Details
  y += 70
  for (const [label, value] of CATALOGUE_DETAILS(page)) {
    ctx.fillStyle = 'rgba(27,26,23,0.12)'
    ctx.fillRect(x, y, max, 2)
    ctx.fillStyle = MUTED
    ctx.font = `600 17px ${SANS}`
    spaced(ctx, label.toUpperCase(), x, y + 34, 4)
    ctx.fillStyle = INK
    ctx.font = `500 25px ${SANS}`
    ctx.fillText(value, x + 170, y + 35)
    y += 52
  }
  ctx.fillStyle = 'rgba(27,26,23,0.12)'
  ctx.fillRect(x, y, max, 2)

  // Good for: small outlined tags
  y += 52
  ctx.fillStyle = MUTED
  ctx.font = `600 17px ${SANS}`
  spaced(ctx, V3_CATALOGUE.goodFor.toUpperCase(), x, y, 4)
  let tx = x + 170
  ctx.font = `600 21px ${SANS}`
  for (const tag of page.goodFor) {
    const tw = ctx.measureText(tag).width + 32
    ctx.strokeStyle = 'rgba(168,121,44,0.55)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(tx, y - 28, tw, 40, 20)
    ctx.stroke()
    ctx.fillStyle = INK
    ctx.fillText(tag, tx + 16, y)
    tx += tw + 10
  }

  // WhatsApp button (the page itself is clickable) + price note
  const bh = 84
  const by = PX_H - 74 - bh
  ctx.fillStyle = INK
  ctx.beginPath()
  ctx.roundRect(x, by, max, bh, bh / 2)
  ctx.fill()
  ctx.fillStyle = '#25d366'
  ctx.beginPath()
  ctx.arc(x + 48, by + bh / 2, 14, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = PAPER
  ctx.font = `600 27px ${SANS}`
  ctx.fillText(V3_CATALOGUE.pageCta, x + 82, by + bh / 2 + 9)
  ctx.textAlign = 'right'
  ctx.font = `600 34px ${SANS}`
  ctx.fillText('→', x + max - 36, by + bh / 2 + 11)
  ctx.textAlign = 'left'
  ctx.fillStyle = MUTED
  ctx.font = `italic 22px ${SERIF}`
  ctx.fillText(V3_CATALOGUE.priceNote, x, PX_H - 32)
}

function blankBack(c) {
  const ctx = c.getContext('2d')
  ctx.fillStyle = PAPER
  ctx.fillRect(0, 0, PX_W, PX_H)
}

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })

const texture = (c, anisotropy) => {
  const t = new CanvasTexture(c)
  t.colorSpace = SRGBColorSpace
  t.anisotropy = anisotropy
  // Drawn at screen size, so no mipmaps: they blur small text
  t.generateMipmaps = false
  t.minFilter = LinearFilter
  return t
}

// Returns [{ front, back }] per leaf (cover first), or null while fonts/photos load
export function usePageTextures(anisotropy = 8) {
  const [leaves, setLeaves] = useState(null)

  useEffect(() => {
    let cancelled = false
    let made = []
    ;(async () => {
      await Promise.all([
        document.fonts.load(`88px ${SERIF}`),
        document.fonts.load(`italic 52px ${SERIF}`),
        document.fonts.load(`30px ${SANS}`),
        document.fonts.load(`600 22px ${SANS}`),
        document.fonts.load('28px Mukta', 'मराठी'),
      ]).catch(() => {})
      const pages = await Promise.all(V3_PAGES.map(async (p) => ({ ...p, img: await loadImage(p.image) })))
      if (cancelled) return

      const n = pages.length
      const scale = pageScale()
      for (let k = 0; k <= n; k++) {
        const front = canvas(scale)
        const back = canvas(scale)
        if (k === 0) drawCover(front)
        else drawText(front, pages[k - 1], k - 1)
        if (k < n) drawPhoto(back, pages[k], k, k === 0)
        else blankBack(back)
        made.push({ front: texture(front, anisotropy), back: texture(back, anisotropy) })
      }
      setLeaves(made)
    })()
    return () => {
      cancelled = true
      made.forEach((l) => {
        l.front.dispose()
        l.back.dispose()
      })
      made = []
    }
  }, [anisotropy])

  return leaves
}
