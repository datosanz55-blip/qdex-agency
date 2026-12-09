import { createRoot } from 'react-dom/client'
import LazyFloatPool from '@/components/ui/lazy-float-pool'
import castSrc from './assets/floaters.webp'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12">
    <a className="text-sm font-medium text-cyan-300 hover:underline" href="/">← QDEX Agency</a>
    <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">Интерактивный бассейн</h1>
    <p className="mb-6 mt-3 text-sm text-slate-300 sm:text-base">Проведи пальцем или курсором по воде, чтобы пустить волны.</p>
    <LazyFloatPool
      height="clamp(22rem, 64svh, 45rem)"
      resolution={matchMedia('(max-width: 640px)').matches ? 256 : 512}
      touch="draw"
      castSrc={castSrc}
      className="rounded-3xl border border-white/15"
    />
  </main>,
)
