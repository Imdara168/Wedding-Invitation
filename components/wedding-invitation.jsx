"use client"

import { Mail, MapPin, Calendar, Heart } from "lucide-react"
import Link from "next/link"

export default function WeddingInvitation() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-accent to-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          {/* Decorative element */}
          <div className="flex justify-center mb-8">
            <Heart className="w-12 h-12 text-primary fill-primary opacity-60" />
          </div>

          {/* Couple Names */}
          <div className="space-y-2">
            <h1 className="text-6xl md:text-7xl font-serif font-light tracking-wide text-foreground">
              {" "}
              Long Sovandara <span className="text-primary">&</span> Kham Nangbuta
            </h1>
            <p className="text-sm tracking-widest text-muted-foreground uppercase">Together as One</p>
          </div>

          {/* Wedding Date */}
          <div className="pt-4">
            <p className="text-2xl md:text-3xl font-serif font-light text-foreground">Friday, February 13, 2026</p>
          </div>

          {/* Invitation Message */}
          <div className="max-w-xl mx-auto pt-8">
            <p className="text-lg leading-relaxed text-foreground italic">
              "With joyous hearts, we request the pleasure of your company as we exchange our vows and begin our new
              life together."
            </p>
          </div>

          {/* Scroll indicator */}
          <div className="pt-12 animate-bounce">
            <svg
              className="w-6 h-6 mx-auto text-primary opacity-60"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-serif font-light text-foreground mb-4">Our Story</h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full opacity-60"></div>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-foreground">
            <p>
              We met back in school — and believe it or not, we started off hating each other.
She was that girl who never hesitated to tell the teacher when someone came late to class. And yes, I was that “someone.” I still remember the day she boldly shouted my name, telling the teacher that I was the one who arrived late. I couldn’t believe how fearless she was — and I’ll admit, I was furious. I told myself I’d get my revenge one day.
            </p>
            <p>
              But time passed, and strangely enough, she never gave me a chance. She was always on time, always so perfect, and somehow, that made me notice her even more. Then one day, I saw her talking with other boys in class. We barely knew each other, yet I felt something inside me — jealousy. That’s when I realized I might be catching feelings for the very girl I once couldn’t stand.
            </p>
            <p>
              A few weeks later, I found her on social media and added her right away. When she accepted, I couldn’t help but send her a message, replying to one of her stories. I asked about the place she posted, and the moment she replied — my heart melted. I used to hate her, but suddenly I didn’t even know where those feelings had gone. Her words were warm, kind, and sweet.
            </p>
            <p>We started texting more and more, and each day my feelings grew stronger. Then came the day I gathered all my courage and confessed my feelings to her. I’ll never forget her answer — she said Yes. She said she would go on a date with me. That was the moment everything changed.</p>
            <p>From that day on, we promised each other to stay together forever — to grow, to love, and to build a life side by side. And today, as we stand here ready to marry, I can’t help but think back to that mischievous girl who once snitched on me. Who would’ve thought that the girl I used to hate would become the love of my life?</p>
            <p>Our story began with laughter, teasing, and a bit of chaos — but it turned into something truly beautiful. And today, we begin our next chapter, hand in hand, as husband and wife. ❤️</p>
          </div>
        </div>
      </section>

      {/* Event Details Section */}
      <section className="py-20 px-4 bg-accent">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl font-serif font-light text-center text-foreground mb-16">Celebration Details</h2>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Time */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-light text-foreground mb-2">Time</h3>
              <p className="text-lg text-muted-foreground mb-1">Friday, February 13, 2026</p>
              <p className="text-lg text-muted-foreground">5:00 PM</p>
            </div>

            {/* Venue */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-light text-foreground mb-2">Venue</h3>
              <p className="text-lg text-muted-foreground mb-1">Building L, Koh Pich</p>
              <p className="text-lg text-muted-foreground">HW3R+G8H, Sopheak Mongkol Rd, Phnom Penh</p>
            </div>
          </div>

          {/* Get Directions Button */}
          <div className="flex justify-center">
            <a
              href="https://maps.app.goo.gl/FQeVbwNp3HdSHCsn9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-full font-serif font-light text-lg hover:opacity-90 transition-opacity"
            >
              <MapPin className="w-5 h-5" />
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Reception Details */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm tracking-widest text-muted-foreground uppercase mb-4">Reception to Follow</p>
          <p className="text-lg leading-relaxed text-foreground italic">
            "Join us for an evening of fine dining, dancing, and celebration as we share our joy with those we hold most
            dear."
          </p>
        </div>
      </section>

      {/* RSVP Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-background to-accent">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-serif font-light text-foreground">We Hope You Can Join Us</h2>

          <p className="text-lg leading-relaxed text-muted-foreground">
            Your love and support mean the world to us. We sincerely hope you can celebrate this special day with us.
          </p>

          <div className="flex justify-center pt-4">
            <Link href="/rsvp">
              <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-serif font-light text-lg hover:opacity-90 transition-opacity inline-flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Register Here
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="py-20 px-4 bg-white border-t-2 border-accent">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="flex justify-center mb-6">
            <Heart className="w-10 h-10 text-primary fill-primary opacity-60" />
          </div>

          <p className="text-lg leading-relaxed text-foreground italic mb-8">
            "With all our love and anticipation, we look forward to celebrating with you. See you there!"
          </p>

          <p className="text-xl font-serif font-light text-foreground">With Love,</p>
          <p className="text-2xl font-serif font-light text-foreground">
            Dara <span className="text-primary">&</span> Buta
          </p>

          <p className="text-sm text-muted-foreground pt-6">"Love is a journey that two hearts travel together"</p>
        </div>
      </section>
    </main>
  )
}
