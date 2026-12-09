import { createRoot } from 'react-dom/client'
import LazyFloatPool from '@/components/ui/lazy-float-pool'
import castSrc from './assets/floaters.webp'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <main>
    <LazyFloatPool
      resolution={matchMedia('(max-width: 640px)').matches ? 256 : 512}
      touch="draw"
      castSrc={castSrc}
    />
  </main>,
)
