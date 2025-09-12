"use client"

import { useState } from "react"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { About } from "@/components/about"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"
import AdvancedChatWidget from "@/components/advanced-chat-widget"

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false)

  const handleOpenChat = () => {
    setIsChatOpen(true)
  }

  const handleCloseChat = () => {
    setIsChatOpen(false)
  }

  return (
    <main className="min-h-screen">
      <Hero onOpenChat={handleOpenChat} />
      <Features />
      <About />
      <Testimonials />
      <Footer />
      <AdvancedChatWidget isOpen={isChatOpen} onClose={handleCloseChat} />
    </main>
  )
}
