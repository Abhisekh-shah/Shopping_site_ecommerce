import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'
function About() {
  return (
    <div>
      
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={'ABOUT'} text2={'US'}/>
      </div>
    <div className="my-10 flex flex-col md:flex-row gap-16">
      <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
      <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
  <p>At forever, we are passionate about bringing you high-quality products that combine style, functionality, and value. Our mission is to make shopping effortless and enjoyable, offering carefully curated collections that cater to every taste and lifestyle.</p>      
  <p> We believe in delivering not just products, but an experience — from seamless browsing to fast delivery and exceptional customer service. Join us on our journey and discover the perfect pieces that elevate your everyday life.</p>
      <b className='text-gray-800'>Our Mission</b>
      <p>Our mission is to provide high-quality, stylish products that inspire confidence and make everyday life better for our customers, while delivering an exceptional shopping experience.</p>
      </div>
    </div>

    <div className="text-xl py-4">
      <Title text1={'WHY'} text2={'CHOOSE US'}/>
    </div>
    <div className="flex flex-col md:flex-row text-sm mb-20">
      <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
        <b>Quality Assurance:</b>
        <p className='text-gray-600'>We are committed to delivering products of the highest quality. Every item is carefully inspected and crafted to meet our strict standards, ensuring you receive nothing but the best.</p>
      </div>
      <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
        <b>Convenience:</b>
        <p className='text-gray-600'>Shop anytime, anywhere with ease. Our user-friendly platform ensures a smooth and hassle-free shopping experience, making it simple to find, order, and receive your favorite products.</p>
      </div>
      <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
        <b>Exceptional Customer Service:</b>
        <p className='text-gray-600'>We pride ourselves on providing exceptional customer service. Our dedicated team is always ready to assist you, ensuring a seamless and satisfying shopping experience from start to finish.</p>
      </div>
    </div>
 <NewsLetterBox/>
    </div>
  )
}

export default About
