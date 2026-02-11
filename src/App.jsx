import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <body className="text-black font-medium bg-white w-full">
      <section className="w-full py-10 md:py-16">
        <div className="max-w-screen-xl mx-auto px-8">
          <h1 className="text-2xl md:text-3xl xl:text-4xl mb-4 xl:mb-5 font-semibold text-center">Our Story</h1>
          <div className="text-base md:text-lg xl:text-xl flex items-center justify-center gap-5 flex-col text-center">
            <p>No Distributors. No Markups. No BS. </p>
            <p>We keep it simple—no middlemen, no inflated prices, just top-tier products at prices that make sense.
              By
              cutting out distributors, we deliver premium products without the extra costs. That means fresher
              flower, cleaner concentrates, and high-quality edibles straight from the source.</p>
            <p>While other brands jack up prices to cover fees, we don’t play that game. No overpriced hype, no
              shady
              shortcuts—just pure, high-quality cannabis for real ones like you.</p>
          </div>
          <div className="flex items-center justify-center w-full mt-7">
            <img src="/images/about-us.png" alt="about-us-image" className="border border-transparent rounded-3xl" />
          </div>
        </div>
      </section>
      <section
        className=" w-full bg-neutral-50 bg-[url('/images/topic-section-bottom.svg')] bg-no-repeat bg-bottom bg-cover">
        <div className="max-w-screen-2xl mx-auto px-10">
          <h2 className="text-xl md:text-2xl xl:text-3xl mb-4 xl:mb-5 font-semibold text-center">Topic</h2>
          <div className="mt-6 md:mt-9 grid grid-cols-1 gap-10 md:gap-16 2xl:gap-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
              <div
                className="flex items-center justify-center border border-transparent rounded-3xl order-2 md:order-1">
                <img src="/images/story.png" alt="Story-image"
                  className="object-cover w-full border border-transparent rounded-3xl" />
              </div>
              <div className="flex flex-col justify-center order-1 md:order-2">
                <p className="font-semibold text-xl md:text-2xl xl:text-3xl mb-2.5 text-left">Straight from the
                  Source to Your Stash.</p>
                <p className="text-base md:text-lg xl:text-xl text-left">Good weed starts with good growers—that’s
                  why we partner directly with top cultivators who
                  know
                  their craft. From carefully selected genetics to expert care, every plant is grown with
                  intention, ensuring you get the freshest, most potent product possible. Whether you’re
                  rolling
                  up or dabbing, you’re getting the good stuff straight from the source—just how it should be.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
              <div className="flex items-center justify-center border border-transparent rounded-3xl order-2">
                <img src="/images/Mission.png" alt="Mission-image"
                  className="object-cover w-full border border-transparent rounded-3xl" />
              </div>
              <div className="flex flex-col justify-center order-1">
                <p className="font-semibold text-xl md:text-2xl xl:text-3xl mb-2.5 text-left">The Plug that Always
                  Pulls Through.</p>
                <p className="text-base md:text-lg xl:text-xl text-left mb-3">Whether you’re shopping online or
                  waiting
                  on a delivery, we make sure your experience is smooth and easy.
                </p>
                <p className="text-base md:text-lg xl:text-xl text-left">﻿We’re your trusted plug, always ready to
                  come through with the best products and service. From expert advice to fast, reliable
                  delivery, we’ve got your back—always.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
              <div
                className="flex items-center justify-center border border-transparent rounded-3xl order-2 md:order-1" >
              <img src="/images/Your-dealer-on-demand.png" alt="delicery-service-image"
                className="object-cover w-full border border-transparent rounded-3xl" />
            </div>
            <div className="flex flex-col justify-center order-1 md:order-2">
              <p className="font-semibold text-xl md:text-2xl xl:text-3xl mb-2.5 text-left">Your Favorite Brand’s
                Favorite Brand.</p>
              <p className="text-base md:text-lg xl:text-xl text-left mb-3">Forget following trends—we’re setting
                them. We’re your dealer on demand; no gimmicks, no fine print. We ditched the corporate vibe
                to create a community for stoners, by stoners.
              </p>
              <p className="text-base md:text-lg xl:text-xl text-left">Our focus? Sourcing the best products and
                supporting our Wolfpack. Whether you’re an OG or a newbie, consider this your invite to the
                smoke circle.
              </p>
            </div>
          </div>
        </div>
        </div>
      </section>
      <section className="py-10 md:py-16 w-full bg-neutral-50">
        <div className="max-w-screen-2xl mx-auto px-10">
          <h2 className="text-xl md:text-2xl xl:text-3xl mb-4 xl:mb-5 font-semibold text-center">Blogs</h2>
          <div>
            <div className="flex flex-wrap">
              <article className="p-3 w-full sm:w-1/2 lg:w-1/3">
                <a href="#">
                  <div
                    className="border border-transparent rounded-3xl overflow-hidden cursor-pointer bg-slate-100 ">
                    <img src="/images/does-sativa-make-you-hungry.png" alt="does-sativa-make-you-hungry"
                      className="object-cover transition-transform duration-700 ease-in-out hover:scale-110" />
                  </div>
                </a>
                <div className="mt-4">
                  <div className="flex gap-2 items-start">
                    <a href="https://hyperwolf.com/w/category/blog/"
                      className="flex items-center justify-center bg-yellow-400 border border-transparent rounded-3xl px-4 py-1.5 no-underline !text-black">Thca
                      Flower</a>
                  </div>
                  <div>
                    <p className="text-lg md:text-xl mt-3 md:mt-4 font-semibold mb-1.5">
                      <span>Is THCa Actually Legal?</span>
                    </p>
                  </div>
                  <div>
                    <p className="font-normal leading-7 text-base mt-2.5 text-gray-600 line-clamp-3">So, you're
                      about to place your first Hyperwolf Hemp order and you're wondering, 'is THCa
                      legal?' We appreciate the caution, so we're happy to give you the breakdown!
                    </p>
                  </div>
                  <p className="text-sm md:text-base leading-7 text-gray-600 font-normal mt-2.5 md:mt-3">Sep 08,
                    2025
                    11:01 am</p>
                </div>
              </article>
              <article className="p-3 w-full sm:w-1/2 lg:w-1/3">
                <a href="#">
                  <div
                    className="border border-transparent rounded-3xl overflow-hidden cursor-pointer bg-slate-100 ">
                    <img src="/images/does-sativa-make-you-hungry.png" alt="does-sativa-make-you-hungry" className="object-cover transition-transform duration-700 ease-in-out hover:scale-110" />
                  </div>
                </a>
                <div className="mt-4">
                  <div className="flex gap-2 items-start">
                    <a href="https://hyperwolf.com/w/category/blog/"
                      className="flex items-center justify-center bg-yellow-400 border border-transparent rounded-3xl px-4 py-1.5 no-underline !text-black">Thca
                      Flower</a>
                  </div>
                  <div>
                    <p className="text-lg md:text-xl mt-3 md:mt-4 font-semibold mb-1.5">
                      <span>Is THCa Actually Legal?</span>
                    </p>
                  </div>
                  <div>
                    <p className="font-normal leading-7 text-base mt-2.5 text-gray-600 line-clamp-3">So, you're
                      about to place your first Hyperwolf Hemp order and you're wondering, 'is THCa
                      legal?' We appreciate the caution, so we're happy to give you the breakdown!
                    </p>
                  </div>
                  <p className="text-sm md:text-base leading-7 text-gray-600 font-normal mt-2.5 md:mt-3">Sep 08,
                    2025
                    11:01 am</p>
                </div>
              </article>
              <article className="p-3 w-full sm:w-1/2 lg:w-1/3">
                <a href="#">
                  <div
                    className="border border-transparent rounded-3xl overflow-hidden cursor-pointer bg-slate-100 ">
                    <img src="/images/does-sativa-make-you-hungry.png" alt="does-sativa-make-you-hungry"
                      className="object-cover transition-transform duration-700 ease-in-out hover:scale-110" />
                  </div>
                </a>
                <div className="mt-4">
                  <div className="flex gap-2 items-start">
                    <a href="https://hyperwolf.com/w/category/blog/"
                      className="flex items-center justify-center bg-yellow-400 border border-transparent rounded-3xl px-4 py-1.5 no-underline !text-black">Thca
                      Flower</a>
                  </div>
                  <div>
                    <p className="text-lg md:text-xl mt-3 md:mt-4 font-semibold mb-1.5">
                      <span>Is THCa Actually Legal?</span>
                    </p>
                  </div>
                  <div>
                    <p className="font-normal leading-7 text-base mt-2.5 text-gray-600 line-clamp-3">So, you're
                      about to place your first Hyperwolf Hemp order and you're wondering, 'is THCa
                      legal?' We appreciate the caution, so we're happy to give you the breakdown!
                    </p>
                  </div>
                  <p className="text-sm md:text-base leading-7 text-gray-600 font-normal mt-2.5 md:mt-3">Sep 08,
                    2025
                    11:01 am</p>
                </div>
              </article>
            </div>
            <div className="flex items-center justify-center mt-6">
              <button className="text-center text-base font-semibold min-w-72 min-h-14 bg-black border border-black rounded-xl text-white">View More</button>
            </div>
          </div>
        </div>
      </section>
    </body>
  )
}
export default App
