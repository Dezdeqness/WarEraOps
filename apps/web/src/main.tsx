import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from '@shared/ui';
import './strict.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
