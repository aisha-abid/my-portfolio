import React from 'react'
import { FaReact } from "react-icons/fa";
import { SiMongodb, SiExpress, SiNodedotjs, SiTailwindcss, SiStripe, SiShopify, SiWordpress } from "react-icons/si";


const Skills = () => {
  return (
<section className=" bg-[#f8f7f1] py-30 px-10 text-white flex justify-center"
id='skills'>
  <div className="max-w-2xl text-center space-y-12">

    <h2 className="text-4xl font-bold tracking-wide text-[#0b2e41]">
      My Skills
    </h2>

    <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-10 sm:gap-x-14">

      {/* MongoDB */}
      <div className="flex w-24 flex-col items-center gap-2 group transition-all duration-300">
        <div className="p-4 rounded-2xl transition-all duration-300 text-[rgb(9,84,44)]
        group-hover:scale-125 group-hover:-translate-y-3 
        group-hover:rotate-6 group-hover:shadow-[0_0_20px_currentColor]">
          <SiMongodb size={64} />
        </div>
        <span className=" text-[rgb(9,84,44)] transition-all duration-300">
          MongoDB
        </span>
      </div>

      {/* Express */}
      <div className="flex w-24 flex-col items-center gap-2 group transition-all duration-300">
        <div className="p-4 rounded-2xl transition-all duration-300 text-[#eec248]
        group-hover:scale-125 group-hover:-translate-y-3 
        group-hover:rotate-6 group-hover:shadow-[0_0_20px_currentColor]">
          <SiExpress size={64} />
        </div>
        <span className="text-[#7a5c00] transition-all duration-300">
          Express
        </span>
      </div>

      {/* React */}
      <div className="flex w-24 flex-col items-center gap-2 group transition-all duration-300">
        <div className="p-4 rounded-2xl transition-all duration-300 text-[#61dbfb]
        group-hover:scale-125 group-hover:-translate-y-3 
        group-hover:rotate-6 group-hover:shadow-[0_0_20px_currentColor]">
          <FaReact size={64} />
        </div>
        <span className="text-[#0b6e8a] transition-all duration-300">
          React
        </span>
      </div>

      {/* Node.js */}
      <div className="flex w-24 flex-col items-center gap-2 group transition-all duration-300">
        <div className="p-4 rounded-2xl transition-all duration-300 text-[#8cc84b]
        group-hover:scale-125 group-hover:-translate-y-3 
        group-hover:rotate-6 group-hover:shadow-[0_0_20px_currentColor]">
          <SiNodedotjs size={64} />
        </div>
        <span className="text-[#3f6a12] transition-all duration-300">
          Node.js
        </span>
      </div>

      {/* Tailwind */}
      <div className="flex w-24 flex-col items-center gap-2 group transition-all duration-300">
        <div className="p-4 rounded-2xl transition-all duration-300 text-[#38bdf8]
        group-hover:scale-125 group-hover:-translate-y-3 
        group-hover:rotate-6 group-hover:shadow-[0_0_20px_currentColor]">
          <SiTailwindcss size={64} />
        </div>
        <span className="text-[#0b6e8a] transition-all duration-300">
          Tailwind
        </span>
      </div>

      {/* Stripe */}
      <div className="flex w-24 flex-col items-center gap-2 group transition-all duration-300">
        <div className="p-4 rounded-2xl transition-all duration-300 text-[#635bff]
        group-hover:scale-125 group-hover:-translate-y-3 
        group-hover:rotate-6 group-hover:shadow-[0_0_20px_currentColor]">
          <SiStripe size={64} />
        </div>
        <span className="text-[#4f46c8] transition-all duration-300">
          Stripe
        </span>
      </div>

      {/* Shopify */}
      <div className="flex w-24 flex-col items-center gap-2 group transition-all duration-300">
        <div className="p-4 rounded-2xl transition-all duration-300 text-[#7ab55c]
        group-hover:scale-125 group-hover:-translate-y-3 
        group-hover:rotate-6 group-hover:shadow-[0_0_20px_currentColor]">
          <SiShopify size={64} />
        </div>
        <span className="text-[#3f6a12] transition-all duration-300">
          Shopify
        </span>
      </div>

      {/* WordPress */}
      <div className="flex w-24 flex-col items-center gap-2 group transition-all duration-300">
        <div className="p-4 rounded-2xl transition-all duration-300 text-[#21759b]
        group-hover:scale-125 group-hover:-translate-y-3 
        group-hover:rotate-6 group-hover:shadow-[0_0_20px_currentColor]">
          <SiWordpress size={64} />
        </div>
        <span className="text-[#21759b] transition-all duration-300">
          WordPress
        </span>
      </div>

    </div>

  </div>
</section>


  )
}

export default Skills