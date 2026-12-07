import { useEffect } from 'react'

function PagePlaceholder({ title }) {
  useEffect(() => {
    document.title =
      title === 'Home'
        ? 'iNest Systems — Technology that works for your business.'
        : `${title} — iNest Systems`
  }, [title])

  return (
    <main id="main-content" tabIndex="-1">
      <h1>{title}</h1>
    </main>
  )
}

export default PagePlaceholder
