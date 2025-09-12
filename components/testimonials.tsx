"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Manager",
    avatar: "/professional-woman-diverse.png",
    content:
      "MARBLE AI has transformed how I approach complex problem-solving. The responses are incredibly thoughtful and actionable.",
  },
  {
    name: "Marcus Rodriguez",
    role: "Software Engineer",
    avatar: "/professional-man.png",
    content:
      "The technical accuracy and depth of MARBLE AI's responses consistently exceed my expectations. It's like having an expert consultant available 24/7.",
  },
  {
    name: "Dr. Emily Watson",
    role: "Research Scientist",
    avatar: "/scientist-woman.jpg",
    content:
      "I use MARBLE AI for research assistance and brainstorming. The quality of insights and ability to understand complex topics is remarkable.",
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-balance mb-6">What Users Say</h2>
          <p className="text-xl text-muted-foreground text-balance">
            Join thousands of satisfied users who trust MARBLE AI
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <Card className="border-border/50">
            <CardContent className="p-8 md:p-12">
              <div className="text-center">
                <blockquote className="text-xl md:text-2xl text-balance leading-relaxed mb-8">
                  "{testimonials[currentIndex].content}"
                </blockquote>
                <div className="flex items-center justify-center gap-4">
                  <Avatar className="w-12 h-12 border-2 border-secondary">
                    <AvatarImage src={testimonials[currentIndex].avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-secondary text-secondary-foreground">
                      {testimonials[currentIndex].name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <div className="font-semibold">{testimonials[currentIndex].name}</div>
                    <div className="text-muted-foreground">{testimonials[currentIndex].role}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <Button variant="outline" size="icon" onClick={prevTestimonial}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="flex gap-2 items-center">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentIndex ? "bg-primary" : "bg-border"
                  }`}
                  onClick={() => setCurrentIndex(index)}
                />
              ))}
            </div>
            <Button variant="outline" size="icon" onClick={nextTestimonial}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
