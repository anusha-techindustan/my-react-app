import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <body className="w-full text-gray-700 font-medium bg-white">
      <header className="flex items-center justify-between h-24 sticky top-0 bg-white z-10">
        <ul className='flex items-center justify-start h-24 gap-2 list-none'>
          <li className='text-center text-sm leading-normal px-4 h-24 cursor-pointer font-bold uppercase flex items-center justify-center hover:bg-gray-700 hover:text-white'>Books</li>
          <li className='text-center text-sm leading-normal px-4 h-24 cursor-pointer font-bold uppercase flex items-center justify-center hover:bg-gray-700 hover:text-white'> Podcast </li>
          <li className='text-center text-sm leading-normal px-4 h-24 cursor-pointer font-bold uppercase flex items-center justify-center hover:bg-gray-700 hover:text-white'>Gallery</li>
          <li className='text-center text-sm leading-normal px-4 h-24 cursor-pointer font-bold uppercase flex items-center justify-center hover:bg-gray-700 hover:text-white'>Products</li>
        </ul>
        <div>
          <h1>MORDENIST CUISINE</h1>
        </div>
        <ul className='flex items-center justify-start h-24 gap-2 list-none'>
          <li className='text-center text-sm leading-normal px-4 h-24 cursor-pointer font-bold uppercase flex items-center justify-center hover:bg-gray-700 hover:text-white'>Press</li>
          <li className='text-center text-sm leading-normal px-4 h-24 cursor-pointer font-bold uppercase flex items-center justify-center hover:bg-gray-700 hover:text-white'>Blog</li>
          <li className='text-center text-sm leading-normal px-4 h-24 cursor-pointer font-bold uppercase flex items-center justify-center hover:bg-gray-700 hover:text-white'>About</li>
          <li className='text-center text-sm leading-normal px-4 h-24 cursor-pointer font-bold uppercase flex items-center justify-center hover:bg-gray-700 hover:text-white'>Search</li>
        </ul>
      </header>
      <section className='w-full'>
        <div className='w-full max-w-screen-xl mx-auto my-2.5 flex items-center justify-center self-center'>
          <img className='w-full h-auto object-cover cursor-pointer' src="https://modernistcuisine.com/wp-content/uploads/Natural-Wonders-Banner-1600x800.jpg" alt="BILLBOARD IMAGE" />
        </div>
        <div className='w-full mb-16'>
          <div className='flex items-center justify-center flex-col max-w-screen-lg mx-auto w-full'>
            <h2 className='text-2xl font-bold mb-3 text-center'>Introducing Natural Wonders<span className='block'> Order Your Copy Today</span></h2>
            <p className='text-center mb-4 text-lg leading-normal font-medium'>We’ve collaborated with <em>National Geographic</em> on an all-new photography book: <em>Natural Wonders</em>, which is now available. This marks the first time Modernist Cuisine founder Nathan Myhrvold’s nature photography has been featured in a dedicated volume, bringing his lifelong passion for exploration, nature, and photography to life in breathtaking, large-format detail. Over the course of 336 pages, you’ll wander the natural world and feel the awe of breathtakingly remote landscapes as well as the surprising poignancy of familiar spaces that humanity has carved out on our planet.</p>
          </div>
        </div>
      </section>
      <section className='grid grid-cols-2 gap-32 w-full max-w-screen-xl mx-auto mb-5'>
        <div className='flex flex-col gap-2'>
          <div className='p-4 hover:bg-gray-700 hover:text-white'>
            <div>
              <img className='w-full h-auto object-cover mb-2.5' src="https://modernistcuisine.com/wp-content/uploads/image-87.png" alt="" />
            </div>
            <p className='text-3xl mb-3 font-bold'>Modernist Ingredients Explained</p>
            <p className='text-base mb-3 font-bold'>January 20, 2026</p>
            <p className='text-base mb-3 font-medium leading-relaxed'>If you’ve ever tried melting cheese for mac and cheese and ended up with a greasy, clumpy
              mess instead of a
              velvety sauce, you’re not alone. Traditional fixes like flour or cornstarch often dull the flavor and weigh
              the dish down with a pasty texture. Fortunately, there’s a better way, and it starts with a […]</p>
          </div>
          <div className='p-4 hover:bg-gray-700 hover:text-white'>
            <div>
              <img className='w-full h-auto object-cover mb-2.5' src="https://modernistcuisine.com/wp-content/uploads/image-81.png" alt="" />
            </div>
            <p className='text-3xl mb-3 font-bold'>Understanding Neapolitan Pizza</p>
            <p className='text-base mb-3 font-bold'>October 29, 2025</p>
            <p className='text-base mb-3 font-medium leading-relaxed'>Neapolitan pizza is a popular style and it’s easy to see why that is. With its signature
              charred bubbles (called leoparding) and soft yet airy crust, this pizza is baked in a scorching-hot oven at
              840–900°F, ensuring a crisp bite and quick bake in just 60–90 seconds. But what makes this pizza so special,
              and […]</p>
          </div>
          <div className='p-4 hover:bg-gray-700 hover:text-white'>
            <div>
              <img className='w-full h-auto object-cover mb-2.5' src="https://modernistcuisine.com/wp-content/uploads/Bread_SCORE_Crisscross-Score_13349.jpg" alt="" />
            </div>
            <p className='text-3xl mb-3 font-bold'>Scoring Bread Dough</p>
            <p className='text-base mb-3 font-bold'>January 20, 2026</p>
            <p className='text-base mb-3 font-medium leading-relaxed'>When you “score” dough, you’re creating a slit (or slits) in the top of the loaf before
              baking. Scoring is a crucial step for most doughs because it facilitates the necessary expansion of a loaf.
              Not all doughs need scoring, and it can sometimes be just for aesthetic purposes depending on the bread type.
              We […]</p>
          </div>
        </div>
        <div className='w-full text-white flex items-start'>
          <div className='w-full bg-red-600 mt-4 border-box'>
            <p className='py-4 px-8 text-center text-3xl font-bold'>In the News</p>
            <span></span> 
            <ul className='list-none ml-0 pl-0 grid grid-cols-1 justify-start gap-1.5 w-full'>
              <li className='py-4 px-8 w-full hover:bg-red-800'>
                <h3 className='text-lg font-bold'>On With Kara Swisher</h3>
                <p className='text-base font-normal mb-3  '>Nathan Myhrvold: Tech’s Renaissance Man</p>
              </li>
              <li className='py-4 px-8 w-full hover:bg-red-800'>
                <h3 className='text-lg font-bold'>WorkLife with Adam Grant</h3> 
                <p className='text-base font-normal mb-3  '>The art of invention with Nathan Myhrvold</p>
              </li> 
              <li className='py-4 px-8 w-full hover:bg-red-800'>
                <h3 className='text-lg font-bold'>Galerie</h3>
                <p className='text-base font-normal mb-3  '>The Collectors: Nathan Myhrvold</p>
              </li>
              <li className='py-4 px-8 w-full hover:bg-red-800'>
                <h3 className='text-lg font-bold'>artnet</h3>
                <p className='text-base font-normal mb-3  '>Artist and Chef Nathan Myhrvold’s New Photos Bring Food Into Intimate Focus</p>
              </li>
              <li className='py-4 px-8 w-full hover:bg-red-800'>
                <h3 className='text-lg font-bold'>Forbes</h3>
                <p className='text-base font-normal mb-3  '>After Decades In High Tech, Nathan Myhrvold Wants Us All To Make Perfect Bread At Home, Part 1 and 2</p>
              </li>
              <li className='py-4 px-8 w-full hover:bg-red-800'>
                <h3 className='text-lg font-bold'>Tasting Table</h3>
                <p className='text-base font-normal mb-3  '>Tasting Table</p>
              </li>
            </ul>
            <div>
              <button className='m-8 min-w-32 bg-white text-red-600 border-none rounded-full text-xl font-bold py-3.5 px-4 outline-none min-h-12 hover:bg-gray-700 '>All News</button>
            </div>
          </div>
        </div>
      </section>
    </body >
  )
}
export default App
