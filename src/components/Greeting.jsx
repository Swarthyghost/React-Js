import React from 'react'

const Greeting = ({ greets, name = 'Friend', time }) => {
  const getTimeOfDay = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Morning'
    if (hour < 17) return 'Afternoon'
    return 'Evening'
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-2xl shadow-md p-8 text-center max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800">
          Good {getTimeOfDay()}, {name}! 👋
        </h1>
        <p className="text-gray-500 mt-2 text-lg">
          {greets ?? "Welcome! Hope you're having a great day."}
        </p>
        <span className="inline-block mt-4 text-sm text-gray-400">
          🕐 {new Date().toLocaleTimeString()}
        </span>
      </div>
    </div>
  )
}

export default Greeting