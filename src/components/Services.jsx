import React from 'react'
import { FaLaptopCode } from 'react-icons/fa'

const Services = () => {
  return (
    <section className='flex flex-col-reverse gap-10 lg:flex-row items-center justify-center px-8 py-30 text-[rgb(11,46,65)] lg:p-24'
    id='services'>
        <div className='flex flex-col gap-2 items-center justify-start'>
          <div className='flex items-center justify-start gap-3 w-full bg-white shadow-md hover:shadow-xl transition-shadow rounded-2xl p-5'>
            <div className='bg-[#1d5452] h-12 w-12 rounded-full flex items-center justify-center'><FaLaptopCode size={20} className='text-[#f8f7f1]'/> </div>Full Stack Web Application
            </div>
 

             <div className='flex items-center justify-start gap-3 w-full bg-white shadow-md hover:shadow-xl transition-shadow rounded-2xl p-5'>
            <div className='bg-[#eec248] h-12 w-12 rounded-full flex items-center justify-center'><FaLaptopCode size={20} className='text-[#f8f7f1]'/> </div>Portfolio & Personal Branding
            </div>


             <div className='flex items-center justify-start gap-3 w-full bg-white shadow-md hover:shadow-xl transition-shadow rounded-2xl p-5'>
            <div className='bg-[#f16540] h-12 w-12 rounded-full flex items-center justify-center'><FaLaptopCode size={20} className='text-[#f8f7f1]'/> </div>Custom Business Websites
            </div>

             <div className='flex items-center justify-start gap-3 w-full bg-white shadow-md hover:shadow-xl transition-shadow rounded-2xl p-5'>
            <div className='bg-[#0b2e41] h-12 w-12 rounded-full flex items-center justify-center'><FaLaptopCode size={20} className='text-[#f8f7f1]'/> </div>Shopify & WordPress Websites
            </div>

 </div>

           <div className="max-w-[500px] flex flex-col gap-6">
         <h2 className="text-5xl font-bold text-[#0b2e41]">
    How I Can Help
  </h2>
          <p className="text-base leading-7 tracking-wide text-[#0b2e41]/90">
    I help businesses and individuals build their online presence with clean,
    modern and fully responsive websites. My goal is to create digital products
    that solve real problems and deliver great user experience.
  </p>

  <p className="text-base leading-7 tracking-wide text-[#0b2e41]/90">
    I handle both design and development, from the pages your customers see to
    the backend behind them. That can be a business website, a Shopify store or
    a full web application with logins, payments and dashboards.
  </p>
        </div>
    </section>
  )
}

export default Services