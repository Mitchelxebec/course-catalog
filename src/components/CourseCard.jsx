import { Link } from 'react-router'

export default function CourseCard({ course }) {
  const isIntermediate = course.category === 'Intermediate'

  return (
    <Link
      to={`/courses/${course.slug}`}
      className="group bg-white border border-border rounded-card p-6
                 flex flex-col gap-3 cursor-pointer
                 transition-all duration-200
                 hover:shadow-card
                 hover:-translate-y-0.5 hover:border-accent"
    >
      {/* Top row: badge */}
      <div className="flex items-start justify-between gap-2">
        <span
          className={[
            'text-[11px] font-semibold px-[0.65rem] py-1 rounded-full whitespace-nowrap',
            isIntermediate
              ? 'bg-accent-bg text-accent'
              : 'bg-green-bg text-[#15803d]',
          ].join(' ')}
        >
          {course.category}
        </span>
      </div>

      {/* Title */}
      <p className="text-[1rem] font-bold leading-snug">{course.title}</p>

      {/* Duration */}
      <p className="text-[13px] text-muted flex items-center gap-1">
        <span aria-hidden="true" className="text-[12px]">⏱</span>
        {course.duration}
      </p>

      {/* CTA */}
      <p className="text-[13px] font-semibold text-accent mt-auto">
        View course →
      </p>
    </Link>
  )
}
