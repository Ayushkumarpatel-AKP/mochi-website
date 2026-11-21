import { createRoot } from 'react-dom/client'
import './tailwind.css'
import './kit/stageshow.css'
import './site.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(<App />)
