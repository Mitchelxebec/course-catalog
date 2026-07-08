import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <div className="max-w-[500px] mx-auto mt-20 px-8 text-center">
      <p className="text-[5rem] font-extrabold text-border leading-none mb-4">
        404
      </p>
      <h2 className="text-[1.25rem] font-bold mb-2">Page not found</h2>
      <p className="text-muted mb-6">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-block bg-accent text-white font-semibold text-[14px]
                   px-6 py-[0.65rem] rounded-lg hover:opacity-90 transition-opacity"
      >
        ← Back to all courses
      </Link>
    </div>
  )
}
