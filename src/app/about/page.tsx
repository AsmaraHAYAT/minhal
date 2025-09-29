'use client'
import Image from 'next/image'

const About = () => {
  return (
    <div>
      <h1>About Foodie Paradise</h1>
      <p>
        Foodie Paradise is a platform built to share authentic recipes, cooking
        tips, and food experiences to inspire home cooks everywhere.
      </p>
      <Image
        src="/food-about.jpg"
        alt="About Foodie Paradise"
        width={800}
        height={400}
        className="page-image"
      />
    </div>
  )
}

export default About
