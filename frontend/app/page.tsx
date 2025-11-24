"use client"

import Link from "next/link"
import { Check, Zap, Users, Brain } from "lucide-react"
import { Button } from "@/components/ui/button"
import Chatbot from "@/components/chatbot"
import { useState } from "react"

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">TaskWave</span>
          </div>
          <div className="flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition">
              Home
            </Link>
            <Link href="/faq" className="text-foreground hover:text-primary transition">
              FAQ
            </Link>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Organize Your Team's <span className="text-primary">Tasks Effortlessly</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              TaskWave brings AI-powered task management to your team. Plan, organize, and execute with confidence.
              Watch productivity soar.
            </p>
            <div className="flex gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Start Free Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                Watch Demo
              </Button>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8 h-96 flex items-center justify-center border border-primary/30">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full mx-auto flex items-center justify-center">
                  <Brain className="w-10 h-10 text-primary-foreground" />
                </div>
                <p className="text-primary font-semibold">AI-Powered Intelligence</p>
                <p className="text-sm text-muted-foreground">Your tasks, intelligently organized</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold text-foreground">Everything your team needs</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built for modern teams who demand simplicity and power
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Zap,
                title: "Lightning-Fast Setup",
                description: "Get started in minutes. No complex configuration needed.",
              },
              {
                icon: Brain,
                title: "AI-Powered Insights",
                description: "Smart task prioritization and deadline predictions.",
              },
              {
                icon: Users,
                title: "Team Collaboration",
                description: "Real-time updates and seamless team communication.",
              },
              {
                icon: Check,
                title: "Progress Tracking",
                description: "Visual dashboards to monitor team productivity.",
              },
            ].map((feature, i) => {
              const Icon = feature.icon
              return (
                <div
                  key={i}
                  className="bg-card border border-border rounded-xl p-8 space-y-4 hover:border-primary/50 transition"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold text-foreground">Trusted by 5000+ Teams</h2>
            <p className="text-lg text-muted-foreground">From startups to enterprises, teams love TaskWave</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { metric: "+250%", label: "Productivity Increase" },
              { metric: "15h", label: "Time Saved Per Week" },
              { metric: "99.9%", label: "Uptime Guarantee" },
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-2">
                <div className="text-4xl font-bold text-primary">{stat.metric}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto space-y-8 text-center">
          <h2 className="text-4xl font-bold text-foreground">Ready to transform your workflow?</h2>
          <p className="text-xl text-muted-foreground">
            Join thousands of teams already using TaskWave to stay organized and productive.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Start Your Free Trial
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">No credit card required. 14-day free trial.</p>
        </div>
      </section>

      {/* Chatbot */}
      <Chatbot isOpen={chatOpen} onToggle={setChatOpen} />
    </main>
  )
}
