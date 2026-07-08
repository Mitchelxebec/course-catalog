import { useParams, useNavigate, Link } from 'react-router'
import { courses } from '../data/courses'

export default function CourseDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()

  const course = courses.find(c => c.slug === slug)

  /* ── Not found ── */
  if (!course) {
    return (
      <div className="max-w-[500px] mx-auto mt-20 px-4 sm:px-8 text-center">
        <p className="text-[5rem] font-extrabold text-[#e4e4e7] leading-none mb-4">404</p>
        <h2 className="text-[1.25rem] font-bold mb-2">Course not found</h2>
        <p className="text-[#71717a] mb-6">
          There's no course at this URL. The link might be wrong or the course
          may no longer exist.
        </p>
        <Link
          to="/"
          className="inline-block bg-[#6366f1] text-white font-semibold text-[14px]
                     px-6 py-[0.65rem] rounded-lg hover:opacity-90 transition-opacity"
        >
          ← Back to all courses
        </Link>
      </div>
    )
  }

  const isIntermediate = course.category === 'Intermediate'

  return (
    <div className="max-w-[700px] mx-auto mt-8 sm:mt-12 mb-16 px-4 sm:px-8">

      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-[14px] font-semibold
                   text-[#71717a] bg-transparent border border-[#e4e4e7]
                   rounded-lg px-4 py-2 mb-8 sm:mb-10 cursor-pointer
                   hover:bg-white hover:text-[#18181b] transition-colors duration-150"
      >
        ← Back
      </button>

      {/* Badge */}
      <div className="flex items-center gap-3 mb-4">
        <span
          className={[
            'text-[11px] font-semibold px-[0.65rem] py-1 rounded-full',
            isIntermediate
              ? 'bg-[#eef2ff] text-[#6366f1]'
              : 'bg-[#f0fdf4] text-[#15803d]',
          ].join(' ')}
        >
          {course.category}
        </span>
      </div>

      {/* Title */}
      <h1 className="text-[1.75rem] sm:text-[2rem] font-extrabold leading-[1.2] text-[#18181b] mb-4">
        {course.title}
      </h1>

      {/* Duration */}
      <p className="text-[14px] text-[#71717a] flex items-center gap-[0.4rem] mb-6">
        <span aria-hidden="true">⏱</span>
        {course.duration}
      </p>

      {/* Description */}
      <p className="text-[1rem] text-[#71717a] leading-[1.7] px-5 sm:px-6 py-5
                    bg-white border border-[#e4e4e7] rounded-[12px] mb-8">
        {course.description}
      </p>

      {/* Topics */}
      <p className="text-[0.95rem] font-bold uppercase tracking-[0.06em] text-[#71717a] mb-4">
        Topics covered
      </p>
      <ul className="flex flex-col gap-[0.65rem] list-none">
        {course.topics.map(topic => (
          <li
            key={topic}
            className="flex items-center gap-3 sm:gap-[0.85rem] bg-white border border-[#e4e4e7]
                       rounded-lg px-4 sm:px-[1.1rem] py-[0.85rem] text-[0.95rem] font-medium"
          >
            <span
              className="w-5 h-5 rounded-full bg-[#f0fdf4] text-[#22c55e]
                         flex items-center justify-center text-[11px] shrink-0"
              aria-hidden="true"
            >
              ✓
            </span>
            {topic}
          </li>
        ))}
      </ul>
    </div>
  )
}
