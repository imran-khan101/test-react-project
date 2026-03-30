import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-8">
      <h1 className="text-4xl font-bold">About</h1>
      <p className="text-gray-600 dark:text-gray-400">
        A sandbox for experimenting with React features and libraries.
      </p>
      <Link
        to="/"
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  )
}
