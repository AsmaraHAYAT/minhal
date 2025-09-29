'use client'
import Image from 'next/image'

const Contact = () => {
  return (
    <div>
      <h1>Contact Us</h1>
      <p>
        Want to share your recipe or food story?  
        Email us at <strong>hello@foodieparadise.com</strong>.
      </p>
      <Image
        src="/food-contact.jpg"
        alt="Contact Foodie Paradise"
        width={800}
        height={400}
        className="page-image"
      />
    </div>
  )
}

export default Contact
