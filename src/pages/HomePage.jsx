import { courses } from '../data/courses'
import CourseCard from '../components/CourseCard'

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <div className="max-w-[900px] mx-auto mt-12 sm:mt-16 mb-10 px-4 sm:px-8">
        <p className="text-[13px] font-semibold text-[#6366f1] tracking-wider uppercase mb-3">
          TechyJaunt Cohort 8
        </p>
        <h1 className="text-[2rem] sm:text-[2.6rem] font-extrabold leading-[1.15] text-[#18181b] mb-4">
          Learn at your<br />own pace.
        </h1>
        <p className="text-base sm:text-[1.1rem] text-[#71717a] max-w-2xl">
          Everything from HTML basics to advanced React patterns — structured,
          practical, and beginner-friendly.
        </p>
      </div>

      {/* Section */}
      <div className="max-w-[900px] mx-auto mb-16 px-4 sm:px-8">
        <div className="flex items-baseline justify-between gap-4 flex-wrap mb-6">
          <h2 className="text-[1.15rem] font-bold">
            All Courses{' '}
            <span className="text-[#71717a] font-normal text-[0.9rem]">
              ({courses.length})
            </span>
          </h2>
        </div>

        <div
          className="grid gap-4 sm:gap-5"
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}
        >
          {courses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </main>
  )
}
