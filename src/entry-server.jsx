import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { pages, notFoundPage } from './seo'
import { SITE_URL } from './data/site'

const render = (path) =>
  renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>
  )

export default { render, pages, notFoundPage, SITE_URL }
