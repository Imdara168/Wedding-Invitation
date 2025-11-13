"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Heart } from "lucide-react"

export default function RSVPClient() {
  const [formData, setFormData] = useState({
    nameEnglish: "",
    nameKhmer: "",
    sex: "",
    attendeeCount: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("[v0] RSVP Form submitted:", formData)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-background via-accent to-background flex items-center justify-center px-4 py-20">
        <div className="max-w-md mx-auto text-center space-y-8">
          <div className="flex justify-center">
            <Heart className="w-16 h-16 text-primary fill-primary opacity-60" />
          </div>

          <div>
            <h1 className="text-4xl font-serif font-light text-foreground mb-4">Thank You!</h1>
            <p className="text-lg text-muted-foreground mb-6">
              We've received your registoration and can't wait to celebrate with you on our special day.
            </p>
          </div>

          <Link href="/">
            <button className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-full font-serif font-light text-lg hover:opacity-90 transition-opacity">
              <ArrowLeft className="w-5 h-5" />
              Return to Invitation
            </button>
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-accent to-background px-4 py-20">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/">
            <button className="inline-flex items-center gap-2 text-primary hover:opacity-70 transition-opacity mb-6">
              <ArrowLeft className="w-5 h-5" />
              Back to Invitation
            </button>
          </Link>

          <div className="flex justify-center mb-4">
            <Heart className="w-12 h-12 text-primary fill-primary opacity-60" />
          </div>

          <h1 className="text-4xl font-serif font-light text-foreground mb-2">Registration</h1>
          <p className="text-muted-foreground">Please fill in your details below</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          {/* Name in English */}
          <div>
            <label htmlFor="nameEnglish" className="block text-sm font-medium text-foreground mb-2">
              Name in English
            </label>
            <input
              type="text"
              id="nameEnglish"
              name="nameEnglish"
              value={formData.nameEnglish}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
              className="w-full px-4 py-2 border-2 border-accent rounded-lg focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {/* Name in Khmer */}
          <div>
            <label htmlFor="nameKhmer" className="block text-sm font-medium text-foreground mb-2">
              Name in Khmer
            </label>
            <input
              type="text"
              id="nameKhmer"
              name="nameKhmer"
              value={formData.nameKhmer}
              onChange={handleChange}
              required
              placeholder="Enter your name in Khmer"
              className="w-full px-4 py-2 border-2 border-accent rounded-lg focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {/* Sex/Gender */}
          <div>
            <label htmlFor="sex" className="block text-sm font-medium text-foreground mb-2">
              Gender
            </label>
            <select
              id="sex"
              name="sex"
              value={formData.sex}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border-2 border-accent rounded-lg focus:outline-none focus:border-primary transition-colors"
            >
              <option value="">Select your gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Number of Attendees */}
          <div>
            <label htmlFor="attendeeCount" className="block text-sm font-medium text-foreground mb-2">
              Number of People Attending
            </label>
            <input
              type="number"
              id="attendeeCount"
              name="attendeeCount"
              value={formData.attendeeCount}
              onChange={handleChange}
              required
              min="1"
              placeholder="How many people will attend?"
              className="w-full px-4 py-2 border-2 border-accent rounded-lg focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3 pt-6">
            <button
              type="submit"
              className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-full font-serif font-light text-lg hover:opacity-90 transition-opacity"
            >
              Submit
            </button>

            <Link href="/">
              <button
                type="button"
                className="w-full px-6 py-3 border-2 border-primary text-primary rounded-full font-serif font-light text-lg hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Return Back
              </button>
            </Link>
          </div>
        </form>
      </div>
    </main>
  )
}
