import { useParams } from 'react-router'
import { courses } from '../data/courses'
import CourseCard from '../components/CourseCard'

export default function CategoryPage() {
  const { category } = useParams()

  const filtered = courses.filter(
    c => c.category.toLowerCase() === category.toLowerCase()
  )

  return (
    <main>
      {/* Hero */}
      <div className="max-w-[900px] mx-auto mt-12 sm:mt-16 mb-10 px-4 sm:px-8">
        <p className="text-[13px] font-semibold text-[#6366f1] tracking-wider uppercase mb-3">
          Filtered view
        </p>
        <h1 className="text-[1.75rem] sm:text-[2rem] font-extrabold leading-[1.15] text-[#18181b] mb-2">
          {category} Courses
        </h1>
        <p className="text-base sm:text-[1.1rem] text-[#71717a]">
          {filtered.length} {filtered.length === 1 ? 'course' : 'courses'} matched
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-[900px] mx-auto mb-16 px-4 sm:px-8">
        {filtered.length === 0 ? (
          <p className="text-center text-[#71717a] py-16">
            No courses found in this category.
          </p>
        ) : (
          <div
            className="grid gap-4 sm:gap-5"
            style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}
          >
            {filtered.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
