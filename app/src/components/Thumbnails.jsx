import { useState } from 'react'
import Modal from './Modal'
import thumb1 from '../assets/thumb-1.jpg'
import thumb2 from '../assets/thumb-2.jpg'
import thumb3 from '../assets/thumb-3.jpg'
import thumb4 from '../assets/thumb-4.jpg'

const thumbnails = [thumb1, thumb2, thumb3, thumb4]

export default function Thumbnails() {
  const [active, setActive] = useState(null)
  const close = () => setActive(null)

  return (
    <section
      aria-label="Thumbnails"
      className="mx-auto w-[min(1180px,calc(100%_-_56px))] px-1 pb-[69px] pt-[69px] text-center max-sm:pb-12 max-sm:pt-12"
    >
      <h2 className="text-[38px] font-extrabold leading-[1.34] text-white max-sm:text-[30px]">
        Thumbnails
      </h2>
      <div className="mt-[69px] grid grid-cols-2 gap-7 max-sm:mt-10 max-sm:grid-cols-1 max-sm:gap-5">
        {thumbnails.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Enlarge thumbnail ${i + 1}`}
            className="block cursor-pointer overflow-hidden rounded-[18px]"
          >
            <img
              src={src}
              alt=""
              draggable="false"
              className="aspect-[573/323] h-auto w-full rounded-[18px] object-cover transition-transform duration-300 hover:scale-[1.02]"
            />
          </button>
        ))}
      </div>

      <Modal open={active !== null} onClose={close} variant="media" label="Thumbnail preview">
        {active !== null && (
          <img
            src={thumbnails[active]}
            alt=""
            draggable="false"
            className="block max-h-[90vh] w-auto max-w-full rounded-[18px] object-contain"
          />
        )}
      </Modal>
    </section>
  )
}
