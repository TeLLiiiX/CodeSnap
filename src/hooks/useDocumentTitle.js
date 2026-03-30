import { useEffect } from 'react'

import { APP_NAME } from '../lib/brand.js'

const BASE = APP_NAME

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title?.trim() ? `${title} · ${BASE}` : BASE
  }, [title])
}
