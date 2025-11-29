'use client'

import {useState} from 'react'
import { useToast } from '../../hooks/ToastProvider'

export default function Subscribe() {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showToast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) {
      showToast('Please enter an email')
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data?.message || 'Subscribe failed')

      showToast('Thankyou for Subscribing!')
      setEmail('')
    } catch (err) {
      console.error(err)
      showToast('Failed to subscribe. Try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mb-24 flex flex-col md:flex-row gap-4 md:gap-9 items-center">
      <h2 className="text-[1.25rem]">Subscribe to our updates</h2>
      <form onSubmit={handleSubmit} className="flex gap-4 flex-col md:flex-row items-center">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 border border-transparent rounded-[14px] bg-[#ABABAB1A] px-[15px] py-[11px] h-[2.6rem]   focus:outline-none focus:border-gray-400 focus:ring-black "
          placeholder="hello@xample.co"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-black w-full md:w-26 text-white px-[15px] py-[11px] 
                     rounded-[14px] hover:bg-gray-200 border-transparent border hover:text-black hover:border  font-medium
                      transition duration-300 ease-in-out cursor-pointer`"
        >
          {isSubmitting ? (
            <div className="flex items-center gap-3">
              <span className="loader w-6 h-6"></span>
            </div>
          ) : (
            'Subscribe'
          )}
        </button>
      </form>
    </section>
  )
}

