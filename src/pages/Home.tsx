import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-8">
      <h1 className="text-4xl font-bold">Home</h1>
      <p className="text-gray-600 dark:text-gray-400">
        React + Vite + TypeScript playground
      </p>
      <Link
        to="/about"
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
      >
        Go to About
      </Link>
    </div>
  )
}
