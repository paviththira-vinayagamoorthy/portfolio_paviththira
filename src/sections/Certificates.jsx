import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, BookOpen, Maximize2, X } from 'lucide-react'
import { PageFlip } from 'page-flip'
import { certificates } from '../data/certificates.js'
import './Certificates.css'

const pageCount = certificates.length
const motionPreference = '(prefers-reduced-motion: reduce)'
const turnDuration = 760

class AlbumPageFlip extends PageFlip {
  userStop(position, isSwipe = false) {
    // Keep ordinary taps available for previews while allowing arrow and swipe turns.
    super.userStop(position, isSwipe || this.getState() === 'read')
  }
}

function CertificatePage({ certificate, number, visible, onPreview }) {
  const { title, issuer, issueDate, detail, image, courseRecord, credentialUrl } = certificate

  return (
    <article className="album-leaf" inert={!visible}>
      <div className="album-paper">
        <header className="album-page-heading">
          <h3>{title}</h3>
          <p>{issuer} <span aria-hidden="true">·</span> {issueDate ?? 'Year not recorded'}</p>
          {detail && <p>{detail}</p>}
        </header>
        {image ? (
          <button className="album-scan" type="button" aria-label={`Preview ${title}`} onClick={(event) => onPreview({ title, image, issuer }, event.currentTarget)}>
            <img src={image} alt={`${title} from ${issuer}`} loading="lazy" draggable={false} />
            <span className="album-enlarge" aria-hidden="true"><Maximize2 size={15} /></span>
          </button>
        ) : (
          <div className="album-page-mark" aria-hidden="true"><Award /></div>
        )}
        <footer className="album-page-footer">
          {courseRecord && (
            <button className="album-link" type="button" onClick={(event) => onPreview({
              title: 'Diploma in English course record', image: courseRecord, issuer,
            }, event.currentTarget)}>View course record <ArrowUpRight size={14} aria-hidden="true" /></button>
          )}
          {credentialUrl && <a className="album-link" href={credentialUrl} target="_blank" rel="noreferrer">View credential <ArrowUpRight size={14} aria-hidden="true" /></a>}
          <span aria-hidden="true">{number}</span>
        </footer>
      </div>
    </article>
  )
}

export default function Certificates() {
  const host = useRef(null)
  const coverButton = useRef(null)
  const reader = useRef(null)
  const nextButton = useRef(null)
  const opening = useRef(false)
  const dialog = useRef(null)
  const previewTrigger = useRef(null)
  const book = useRef(null)
  const closing = useRef(false)
  const [pageSource] = useState(() => document.createElement('div'))
  const [page, setPage] = useState(0)
  const [portrait, setPortrait] = useState(false)
  const [turning, setTurning] = useState(false)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    const stage = host.current
    const preference = window.matchMedia(motionPreference)
    let instance
    let pages
    // Wait for layout before the page-turning engine measures the book.
    const frame = requestAnimationFrame(() => {
      pageSource.className = 'album-flip'
      stage.append(pageSource)
      pages = [...pageSource.children]
      instance = new AlbumPageFlip(pageSource, {
        width: 440,
        height: 550,
        size: 'stretch',
        minWidth: 320,
        maxWidth: 440,
        maxHeight: 550,
        autoSize: false,
        showCover: true,
        showPageCorners: false,
        flippingTime: preference.matches ? 1 : turnDuration,
        maxShadowOpacity: 0.32,
      })
      book.current = instance
      instance.on('changeOrientation', ({ data }) => setPortrait(data === 'portrait'))
      instance.on('flip', ({ data }) => {
        if (data > 0 && stage.contains(document.activeElement) && document.activeElement.closest('.album-leaf')) {
          reader.current.focus({ preventScroll: true })
        }
        setPage(data)
        if (data > 0 && opening.current) {
          opening.current = false
          requestAnimationFrame(() => {
            if (document.activeElement === reader.current) nextButton.current?.focus({ preventScroll: true })
          })
        }
        if (data === 0 && (closing.current || stage.contains(document.activeElement) || reader.current?.contains(document.activeElement))) {
          closing.current = false
          requestAnimationFrame(() => coverButton.current?.focus({ preventScroll: true }))
        }
      })
      instance.on('changeState', ({ data }) => setTurning(data !== 'read'))
      instance.loadFromHTML(pages)
      pageSource.style.minWidth = '0'
      instance.update()
    })

    function updateMotion() {
      if (instance) instance.getSettings().flippingTime = preference.matches ? 1 : turnDuration
    }

    preference.addEventListener('change', updateMotion)
    return () => {
      cancelAnimationFrame(frame)
      preference.removeEventListener('change', updateMotion)
      if (instance) {
        pageSource.append(...pages)
        instance.destroy()
        book.current = null
      }
    }
  }, [pageSource])

  useEffect(() => {
    if (preview && !dialog.current.open) dialog.current.showModal()
  }, [preview])

  const open = page > 0
  const lastVisible = portrait ? page : Math.min(page + 1, pageCount)

  function turn(direction, control) {
    const instance = book.current
    if (!instance || instance.getState() !== 'read') return
    if (direction > 0 && lastVisible >= pageCount) return
    if (direction < 0 && page <= 1) return

    if (control) control.focus({ preventScroll: true })
    else if (document.activeElement?.closest('.album-leaf')) reader.current.focus({ preventScroll: true })
    const instant = window.matchMedia(motionPreference).matches
    if (direction > 0) {
      if (instant) instance.turnToNextPage()
      else instance.flipNext('bottom')
    } else if (instant) instance.turnToPrevPage()
    else instance.flipPrev('bottom')
  }

  function openBook() {
    opening.current = true
    reader.current.focus({ preventScroll: true })
    turn(1)
  }

  function closeBook() {
    const instance = book.current
    if (!instance || instance.getState() !== 'read') return
    closing.current = true
    if (window.matchMedia(motionPreference).matches) instance.turnToPage(0)
    else instance.flip(0, 'bottom')
  }

  function handleKeys(event) {
    if (!open || dialog.current.open || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key === 'ArrowLeft') turn(-1)
    else if (event.key === 'ArrowRight') turn(1)
    else if (event.key === 'Escape') closeBook()
    else return
    event.preventDefault()
  }

  function openPreview(item, button) {
    if (book.current?.getState() !== 'read') return
    previewTrigger.current = button
    setPreview(item)
  }

  return (
    <section id="certificates" tabIndex={-1} aria-labelledby="certificates-heading" onKeyDown={handleKeys}>
      <div className="container album-layout">
        <h2 id="certificates-heading" className="album-sr-only">Certificates &amp; Achievements</h2>
        <div className="album-reader" ref={reader} tabIndex={-1}>
          <div className={`album-stage${open || turning ? ' is-open' : ''}`}>
            <div className="album-binding">
              <div className="album-engine" ref={host} />
            </div>
          </div>
          <div className="album-controls" hidden={!open}>
            <div className="album-pagination" aria-label="Certificate pages">
              <button type="button" className="album-control" aria-label="Previous page" aria-disabled={turning || page <= 1} onClick={(event) => turn(-1, event.currentTarget)}>
                <ArrowLeft size={19} aria-hidden="true" />
              </button>
              <p className="album-page-count" role="status">
                {lastVisible > page ? `Pages ${page}–${lastVisible}` : `Page ${page}`} of {pageCount}
              </p>
              <button ref={nextButton} type="button" className="album-control" aria-label="Next page" aria-disabled={turning || lastVisible >= pageCount} onClick={(event) => turn(1, event.currentTarget)}>
                <ArrowRight size={19} aria-hidden="true" />
              </button>
            </div>
            <button className="album-control album-close" type="button" aria-disabled={turning} onClick={closeBook}>
              <BookOpen size={17} aria-hidden="true" /> Close Book
            </button>
          </div>
        </div>
        {createPortal(
          <>
            <div className="album-cover" data-density="hard" inert={open}>
              <button ref={coverButton} type="button" className="album-cover-button" aria-expanded={open} onClick={openBook}>
                <span className="album-cover-frame" aria-hidden="true" />
                <Award className="album-cover-seal" size={43} strokeWidth={1.15} aria-hidden="true" />
                <span className="album-cover-title">Certificates <i>&amp;</i><br /> Achievements</span>
                <span className="album-open-label">Open Book <ArrowRight size={15} aria-hidden="true" /></span>
              </button>
            </div>
            {certificates.map((certificate, index) => (
              <CertificatePage key={certificate.id} certificate={certificate} number={index + 1}
                visible={open && index + 1 >= page && index + 1 <= lastVisible} onPreview={openPreview} />
            ))}
          </>,
          pageSource,
        )}
      </div>
      <dialog ref={dialog} className="album-preview" aria-labelledby="album-preview-title" onClose={() => {
        setPreview(null)
        previewTrigger.current?.focus({ preventScroll: true })
      }}>
        <header className="album-preview-heading">
          <h3 id="album-preview-title">{preview?.title}</h3>
          <button type="button" className="album-control" aria-label="Close certificate preview" onClick={() => dialog.current.close()}>
            <X size={22} aria-hidden="true" />
          </button>
        </header>
        {preview && (
          <>
            <img src={preview.image} alt={`${preview.title} from ${preview.issuer}`} />
            <a className="album-link" href={preview.image} target="_blank" rel="noreferrer">Open original size <ArrowUpRight size={15} aria-hidden="true" /></a>
          </>
        )}
      </dialog>
    </section>
  )
}
