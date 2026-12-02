// src/hooks/useMarkdowns.js
import useCollection from './useCollection'

/** Markdowns proposed on batches (epic Markdown). */
export default function useMarkdowns() {
  const { items, update, ...rest } = useCollection('/api/markdowns')

  // The manager validates or rejects a proposed markdown
  function setMarkdownStatus(id, status) {
    return update(id, { status })
  }

  return { markdowns: items, update, setMarkdownStatus, ...rest }
}
