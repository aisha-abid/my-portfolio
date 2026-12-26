import React from 'react'
const Home = () => {
  return (
     <section className=' bg-[#f8f7f1] text-[#0b2e41] px-5 py-14 md:px-10 ' id='home'>
      <div className='flex flex-col items-center justify-center md:flex-row md:items-start'>
        <div className='flex flex-col gap-4 md:w-1/3 md:gap-18'>
          <h1 className='text-5xl font-bold md:text-4xl lg:text-5xl'>Hey There,<br/>
        I&apos;m Ayesha Naz</h1>
            <p className='font-medium uppercase tracking-wider text-sm text-[#286f6c] '>
    Full Stack Web Developer
  </p>
        </div>

          <div className='-mt-5 relative w-full max-w-[320px] h-[450px] md:-mt-10 md:w-[300px] md:shrink-0 lg:w-[420px] lg:max-w-none'>
            <img src="/bgc.svg" alt="" className='absolute bottom-0 left-1/2 -translate-x-1/2 w-full' />
          <img src="/ayesha-naz.webp" alt="Ayesha Naz, full stack web developer"
          width="760" height="943" fetchPriority="high"
          className='absolute bottom-0 left-1/2 -translate-x-1/2 w-[350px] z-20' />
        </div>

        
        <div className='mt-8 flex flex-col items-center gap-4 text-center relative z-30 md:mt-0 md:w-1/3 md:items-start md:gap-20 md:text-left lg:gap-30'>
          <p className='leading-relaxed'>I craft fast, user-friendly websites and online stores for businesses in Canada and worldwide.</p>
        <a className='text-[#f16540] hover:underline md:text-xs lg:text-base' href="mailto:aisha.software.engineer@gmail.com">aisha.software.engineer@gmail.com</a>
        </div>
        
       
      </div>
     
      
    </section>
  )
}

export default Home