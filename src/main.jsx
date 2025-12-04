import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MovieSearcher } from './MovieSearcher'
import './styles/movieSearcher.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MovieSearcher />
  </StrictMode>,
)
