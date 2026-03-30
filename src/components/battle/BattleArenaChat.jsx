import React, { memo, useEffect, useRef, useState } from 'react'

function formatTime(ts) {
  try {
    return new Date(ts).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
  } catch {
    return ''
  }
}

const ChatRow = memo(function ChatRow({ at, text }) {
  let iso = ''
  try {
    iso = new Date(at).toISOString()
  } catch {
    /* ignore */
  }
  return (
    <li className="battle-chat__li">
      <time className="battle-chat__time" dateTime={iso || undefined}>
        {formatTime(at)}
      </time>
      <span className="battle-chat__text">{text}</span>
    </li>
  )
})

/**
 * @param {{
 *   messages: { id: string, text: string, at: number }[],
 *   isHost: boolean,
 *   onSend?: (text: string) => void,
 * }} p
 */
function BattleArenaChatInner({ messages, isHost, onSend }) {
  const listRef = useRef(null)
  const [draft, setDraft] = useState('')

  const list = Array.isArray(messages) ? messages : []

  useEffect(() => {
    const el = listRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }, [list.length])

  return (
    <aside className="battle-chat" aria-label="Moderations-Nachrichten">
      <h3 className="battle-chat__h">Moderation</h3>
      <ul ref={listRef} className="battle-chat__list">
        {list.length === 0 ? (
          <li className="battle-chat__empty">Noch keine Nachrichten.</li>
        ) : (
          list.map((m) => <ChatRow key={m.id} at={m.at} text={m.text} />)
        )}
      </ul>
      {isHost ? (
        <form
          className="battle-chat__form"
          onSubmit={(e) => {
            e.preventDefault()
            const t = draft.trim()
            if (!t || !onSend) return
            onSend(t)
            setDraft('')
          }}
        >
          <label className="visually-hidden" htmlFor="battle-chat-input">
            Nachricht an alle
          </label>
          <input
            id="battle-chat-input"
            className="battle-chat__input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Kurze Ansage …"
            maxLength={280}
            autoComplete="off"
          />
          <button type="submit" className="btn btn--ghost btn--sm battle-chat__send">
            Senden
          </button>
        </form>
      ) : (
        <p className="battle-chat__hint">Nur die Moderation kann schreiben.</p>
      )}
    </aside>
  )
}

export const BattleArenaChat = memo(BattleArenaChatInner)
