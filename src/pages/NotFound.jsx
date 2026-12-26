import React from 'react'

const NotFound = () => (
  <section className="bg-white px-5 py-32 text-center text-[#0b2e41]">
    <h1 className="text-4xl font-bold">Page not found</h1>
    <p className="mt-4 text-gray-700">This page doesn&apos;t exist or has moved.</p>
    <a href="/" className="mt-8 inline-block rounded-full bg-[#286f6c] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0b2e41]">
      Go to the homepage
    </a>
  </section>
)

export default NotFound
