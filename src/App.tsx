import { useState } from 'react'
import { Controls } from './components/CardEditor/Controls'
import { SnowBackground } from './components/Layout/SnowBackground'
import { Button } from './components/UI/Button'
import type { CardState } from './types/type-all'
import { useRef } from "react";
import * as htmlToImage from "html-to-image";
import { CardCanvas } from "./components/Preview/CardCanvas";
import { backgrounds } from './another/backgrounds'

function App() {
  const refCard = useRef<HTMLDivElement>(null)

  const [card, setCard] = useState<CardState>({
    title: 'С Новым Годом!',
    message: 'Love you',
    signature: 'От user',
    textColor: 'white',
    position: 'center',
    backgroundId: 'bg-1',
    format: "portait"
  });
  const activeBg = backgrounds.find((b) => b.id === card.backgroundId) || backgrounds[0]
  const downloadCard = async () => {
    if (!refCard.current) return;
    if (document.fonts?.ready) {
      await document.fonts.ready
    }
    const durl = await htmlToImage.toPng(refCard.current, {
      pixelRatio: 2,
      cacheBust: true,
      backgroundColor: 'transparent'
    })
    const link = document.createElement("a")
    link.download = 'new-year-card.png'
    link.href = durl
    link.click()
  }

  const CardShared = async () => {
    if (!refCard.current) return
    if (!navigator.share) {
      alert("Отправь близким!")
      return
    }
    if (document.fonts?.ready) {
      await document.fonts.ready
    }
    const wasd = await htmlToImage.toBlob(refCard.current, {
      pixelRatio: 2,
      cacheBust: true
    })
    if (!wasd) return
    const file = new File([wasd], "new-year-card.png", {
      type: "image/png"
    })
    await navigator.share({
      files: [file],
      title: 'Новогодняя открытка 🎄',
      text: "Я сделал(а) для тебя открытку!",
    })
  }

  return (
    <div className='min-h-full font-ui'>
      <SnowBackground/>
      
      <header className="mx-auto max-w-6xl px-4 pt-6">
        <div className="rounded-3xl bg-white/45 p-4 shadow-soft ring-1 ring-white/50 backdrop-blur-md">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-display text-4xl text-slate-900">
                С Новым Годом!
              </div>
              <div className="text-sm text-slate-700">Тут можешь выбрать фон, написать поздравление и отправить кому-то</div>
            </div>
            <div className="flex gap-2">
              <Button variant='secondary' onClick={downloadCard}>Скачать Открытку!</Button>
              <Button variant='secondary' onClick={CardShared}>Поделиться</Button>
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <section className='rounded-3xl bg-white/45 p-5 shadow-soft ring-1 ring-white/50 backdrop-blur-md'>
            <div className="text-sm font-extrabold text-slate-800">Фон</div>
            {/* надо доделать */}
            <div className="mt-6">
              <Controls state={card} onChange={setCard}/>
            </div>
          </section>
          <section className="order-1 rounded-3xl bg-white/30 p-5 shadow-soft ring-1 ring-white/50 backdrop-blur-md lg:order-2 lg:sticky lg:top-6">
            <div className="text-sm font-extrabold text-slate-800 mb-4">
              Тут ваша открытка
            </div>
            <div className="flex justify-center">
              <CardCanvas state={card} background={activeBg} iref={refCard}/>
            </div>
        </section>
        </div>
      </main>
    </div>
  )
}

export default App
