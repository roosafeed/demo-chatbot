"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Zap } from "lucide-react"
import Chatbot from "@/components/chatbot"
import { useState } from "react"

export default function FAQPage() {
  const [chatOpen, setChatOpen] = useState(false)

  const faqs = [
    {
      category: "Getting Started",
      items: [
        {
          question: "What is TaskWave?",
          answer:
            "TaskWave is an AI-powered task management platform designed to help teams plan, organize, and execute their work efficiently. We combine intuitive task organization with smart AI insights to boost productivity and team collaboration.",
        },
        {
          question: "How do I get started with TaskWave?",
          answer:
            "Getting started is simple! Sign up for a free account, invite your team members, create your first project, and start adding tasks. Our onboarding wizard will guide you through the entire setup process in just 5 minutes.",
        },
        {
          question: "Is there a free trial?",
          answer:
            "Yes! We offer a 14-day free trial with full access to all features. No credit card is required to start. After the trial, you can choose from our flexible pricing plans.",
        },
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and bank transfers for enterprise customers.",
        },
      ],
    },
    {
      category: "Features & Capabilities",
      items: [
        {
          question: "Can I use TaskWave offline?",
          answer:
            "TaskWave is a cloud-based platform that requires an internet connection. However, we are developing an offline mode that will allow you to work offline and sync changes when you reconnect.",
        },
        {
          question: "How many team members can I add?",
          answer:
            "There is no limit to the number of team members you can add! All our plans support unlimited collaborators, so you can scale your team as you grow.",
        },
        {
          question: "What file formats can I import?",
          answer:
            "You can import tasks from CSV, Excel files, or from other popular project management tools like Asana, Monday.com, and Trello. We also have an API for custom integrations.",
        },
        {
          question: "Does TaskWave have mobile apps?",
          answer:
            "Yes! TaskWave is available on iOS and Android. You can manage your tasks, get notifications, and collaborate with your team on the go.",
        },
      ],
    },
    {
      category: "Security & Data",
      items: [
        {
          question: "Is my data secure?",
          answer:
            "Absolutely. We use enterprise-grade encryption (AES-256) for all data in transit and at rest. TaskWave is SOC 2 Type II certified and complies with GDPR, CCPA, and other data protection regulations.",
        },
        {
          question: "Where is my data stored?",
          answer:
            "Your data is stored in secure data centers across multiple regions for redundancy. You can choose your preferred region during setup. We maintain automatic backups every hour.",
        },
        {
          question: "Can I export my data?",
          answer:
            "Yes! You have complete control over your data. You can export your tasks, projects, and team information at any time in multiple formats including CSV and JSON.",
        },
        {
          question: "What is your uptime guarantee?",
          answer:
            "We guarantee 99.9% uptime with our service level agreement (SLA). Our infrastructure is built on redundant systems with automatic failover capabilities.",
        },
      ],
    },
    {
      category: "Billing & Plans",
      items: [
        {
          question: "Can I change my plan anytime?",
          answer:
            "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll adjust your billing accordingly.",
        },
        {
          question: "Do you offer discounts for annual billing?",
          answer:
            "Yes! We offer a 20% discount when you choose annual billing instead of monthly. This is a great way to save on your subscription.",
        },
        {
          question: "Is there a refund policy?",
          answer:
            "We offer a 30-day money-back guarantee. If you're not satisfied with TaskWave, contact our support team for a full refund, no questions asked.",
        },
        {
          question: "Do you offer enterprise pricing?",
          answer:
            "Yes! For teams with 50+ members or enterprise requirements, we offer custom pricing and dedicated support. Contact our sales team for a personalized quote.",
        },
      ],
    },
    {
      category: "Support & Help",
      items: [
        {
          question: "How can I contact support?",
          answer:
            "You can reach our support team via email, live chat, or phone. We also have a comprehensive knowledge base with tutorials and guides. Use the TaskBot chatbot on our website for instant answers!",
        },
        {
          question: "What are your support hours?",
          answer:
            "Our support team is available 24/7 to help you. For paid plans, you get priority support with faster response times. Free trial users have access to our community forum.",
        },
        {
          question: "Do you offer training for my team?",
          answer:
            "Yes! We offer personalized training sessions, webinars, and comprehensive onboarding for all customers. Enterprise customers get a dedicated success manager.",
        },
        {
          question: "Is there a community or user forum?",
          answer:
            "Yes! We have an active community forum where users share tips, ask questions, and help each other. Our team also participates regularly in discussions.",
        },
      ],
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">TaskWave</span>
          </Link>
          <div className="flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition">
              Home
            </Link>
            <Link href="/faq" className="text-foreground text-primary font-semibold">
              FAQ
            </Link>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-transparent border-b border-border">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="text-5xl font-bold text-foreground">Frequently Asked Questions</h1>
          <p className="text-xl text-muted-foreground">
            Find answers to common questions about TaskWave. Can't find what you're looking for? Chat with TaskBot or
            contact our support team.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          {faqs.map((category, catIndex) => (
            <div key={catIndex} className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">{category.category}</h2>
              <Accordion type="single" collapsible className="space-y-4">
                {category.items.map((faq, itemIndex) => (
                  <AccordionItem
                    key={itemIndex}
                    value={`${catIndex}-${itemIndex}`}
                    className="border border-border rounded-lg px-6 data-[state=open]:bg-muted/30 transition"
                  >
                    <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary py-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pt-2 pb-4">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30 border-t border-border">
        <div className="max-w-4xl mx-auto space-y-8 text-center">
          <h2 className="text-3xl font-bold text-foreground">Still have questions?</h2>
          <p className="text-lg text-muted-foreground">
            Our support team is here to help. Reach out via email, chat, or phone.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Contact Support
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 bg-transparent"
            >
              View Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* Chatbot */}
      <Chatbot isOpen={chatOpen} onToggle={setChatOpen} />
    </main>
  )
}
