import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/hero'
import SkillsStack from './components/SkillsStack'
import Greeting from './components/Greeting'

const App = () => {
  const names = "software"
  const [greet, setGreet] = useState('')

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour >= 5 && hour < 12) return 'Good Morning ☀️'
    if (hour >= 12 && hour < 17) return 'Good Afternoon 🌤️'
    if (hour >= 17 && hour < 21) return 'Good Evening 🌆'
    return 'Good Night 🌙'
  }

  useEffect(() => {
    // Set greeting immediately on load
    setGreet(getGreeting())

    // Update greeting every minute in case user stays on page
    const interval = setInterval(() => {
      setGreet(getGreeting())
    }, 60000)

    // Cleanup interval when component unmounts
    return () => clearInterval(interval)
  }, [])

  return (
    <div>
      <Navbar />
      <Hero king={names} />
      <Greeting greets={greet} />
      <SkillsStack />
    </div>
  )
}

export default App