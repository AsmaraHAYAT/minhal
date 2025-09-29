'use client'
import Image from 'next/image'

const Home = () => {
  return (
    <div>
      <h1>Welcome to Foodie Paradise</h1>
      <p>
        Explore mouth-watering recipes, culinary traditions, and food culture
        from different parts of the world. Cook, eat, and enjoy!
      </p>
      <Image
        src="/food-hero.jpg"
        alt="Foodie Paradise hero"
        width={800}
        height={400}
        className="page-image"
      />
    </div>
  )
}

export default Home
