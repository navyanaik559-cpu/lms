import React from 'react'
import { dummyTestimonial, assets } from '../../assets/assets'

const TestimonialsSection = () => {
  return (
    <div className='pb-20 px-8 md:px-0'>

      <h2 className='text-3xl font-medium text-gray-800 text-center'>
        Testimonials
      </h2>

      <p className='md:text-base text-gray-500 mt-3 text-center'>
        Hear from our learners as they share their journeys of transformation,
        success, and how our <br /> platform has made a difference in their lives.
      </p>

      <div className='mt-14 flex flex-wrap justify-center gap-8'>

        {dummyTestimonial.slice(0,3).map((testimonial, index) => (

          <div
            key={index}
            className='w-80 text-sm text-left border border-gray-300
            rounded-lg bg-white shadow-sm overflow-hidden'
          >
            <div className='flex items-center gap-4 px-5 py-4 bg-gray-100'>
              <img
                className='h-12 w-12 rounded-full'
                src={testimonial.image}
                alt={testimonial.name}
              />
              <div>
                <h1 className='text-lg font-medium text-gray-800'>
                  {testimonial.name}
                </h1>
                <p className='text-gray-500 text-sm'>
                  {testimonial.role}
                </p>
              </div>
            </div>
            <div className='p-5 pb-7'>

              <div className='flex gap-1'>
                {[...Array(5)].map((_, i) => (
                  <img
                    className='h-4'
                    key={i}
                    src={
                      i < Math.floor(testimonial.rating)
                        ? assets.star
                        : assets.star_blank
                    }
                    alt="star"
                  />
                ))}
              </div>

              <p className='text-gray-500 mt-5'>
                {testimonial.feedback}
              </p>

            </div>

            <a href='#' className='text-blue-500 underline px-5'>Read more</a>

          </div>

        ))}

      </div>

    </div>
  )
}

export default TestimonialsSection