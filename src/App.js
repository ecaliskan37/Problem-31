import Image from 'next/image'
import { createContext, useContext, useState } from 'react'

const SaleContext = createContext('');

export default function App() {
  const [data, setData] = useState(20);
  return (
    <>
      <button
        onClick={() => setData(p => p + 10)}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >Discount(10)</button>
      <SaleContext value={data}>
        <Hero />
      </SaleContext>
    </>
  )
}

function Hero() {
  const indirim = useContext(SaleContext);

  return (
    <div className='relative backdrop-blur-lg xl:py-16 xl:mt-10 md:py-24 md:mt-20'>
      <div aria-hidden='true' className='absolute inset-0 overflow-hidden'>
        <Image
          src='/hero-full-width.jpg'
          alt='Office Supplies'
          className='h-full w-full object-cover object-center'
          width={500}
          height={500}
        />
      </div>
      <div className='relative mx-auto flex max-w-3xl flex-col items-center px-6 py-32 text-center sm:py-64 lg:px-0'>
        <h1 className='text-5xl font-bold tracking-tight text-white  bg-clip-content
        bg-gradient-to-r from-yellow-400 to-red-500'>
          Her şey %{indirim} indirimli olsun
        </h1>
        <p className={`mt-4 text-xl text-white ${indirim >= 50 ? ' bg-red-700' : 'bg-yellow-200'}`}>
          Yaz sürümümüzden seçenekler hala varken, en son gelişmelere göz atın
        </p>
        <a
          href='#'
          className='mt-8 inline-block rounded-md border border-transparent bg-white px-8 py-3 
          hover:scale-105 transition-transform active:scale-95
          text-base font-medium text-gray-900 hover:bg-gray-100'
        >
          Yeni Gelenleri Satın Alın
        </a>
      </div>
    </div >
  )
}
