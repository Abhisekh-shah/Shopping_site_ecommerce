import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

function Contact() {
  return (
    <div className="bg-white min-h-screen pt-10 px-4 md:px-20">
      {/* Title */}
      <div className="text-center border-t pt-10">
        <Title text1={'CONTACT'} text2={'US'} />
        <p className="text-gray-500 mt-2">We'd love to hear from you. Reach out with any questions or feedback!</p>
      </div>

      {/* Content */}
      <div className="my-12 flex flex-col-reverse md:flex-row items-center gap-12 md:gap-20">
        {/* Text Info */}
        <div className="flex flex-col justify-center gap-6 max-w-lg w-full">
          <div>
            <h2 className="font-semibold text-2xl text-gray-700 mb-2">Our Store</h2>
            <p className="text-gray-500 leading-relaxed">
              44300 Birgunj<br />
              Shreeram Hall, Nepal
            </p>
          </div>

          <div>
            <p className="text-gray-500">
              Tel: (415) 555-0132<br />
              Email: <a href="mailto:admin@forever.com" className="text-blue-600 hover:underline">admin@forever.com</a>
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-2xl text-gray-700 mb-2">Careers at Forever</h2>
            <p className="text-gray-500 mb-4">Learn more about our teams and job openings.</p>
            <button className="border border-black px-6 py-3 rounded-full text-sm font-medium hover:bg-black hover:text-white transition-all duration-300">
              Explore Jobs
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="w-full md:w-[480px] shadow-lg rounded-lg overflow-hidden">
          <img
            className="w-full h-full object-cover"
            src={assets.contact_img}
            alt="Contact Us"
          />
        </div>
      </div>
      <NewsLetterBox/>
    </div>
  )
}

export default Contact
