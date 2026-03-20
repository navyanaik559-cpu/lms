import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { AppContext } from '../../context/AppContext.jsx'
import { Link } from 'react-router-dom'

const CourseCard = ({ course }) => {

  const { currency, calculateRating } = useContext(AppContext)

  const rating = calculateRating(course)

  const discountedPrice = (
    course.coursePrice - (course.discount * course.coursePrice) / 100
  ).toFixed(2)

  return (
    <Link
      to={'/Course/' + course._id}
      onClick={() => scrollTo(0, 0)}
      className='border border-gray-500/30 pb-6 overflow-hidden rounded-lg'
    >

      <img
        className='w-full'
        src={course.courseThumbnail}
        alt={course.courseTitle}
      />

      <div className='p-3 text-left'>

        <h3 className='text-base font-semibold'>
          {course.courseTitle}
        </h3>

        <p className='text-gray-500'>MernStack</p>

        <div className='flex items-center space-x-2 mt-2'>
         <p>{calculateRating(course)}</p>
          <div className='flex'>
            {[...Array(5)].map((_, i) => ( <img key={i} src={i < Math.
            floor(calculateRating(rating)) ? assets.star : assets.star_blank} alt=' '
            className='w-3.5 h-3.5'  />
            ))}
          </div>
         <p className='text-gray-500'>{course.courseRatings.length}</p>
        </div>

        <p className='text-base font-semibold text-gray-800 mt-2'>
          {currency}{discountedPrice}
        </p>

      </div>

    </Link>
  )
}

export default CourseCard