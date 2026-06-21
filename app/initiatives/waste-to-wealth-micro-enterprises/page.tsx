"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { FiArrowRight, FiRefreshCw, FiShoppingBag, FiUsers, FiCheck, FiChevronUp, FiChevronDown } from "react-icons/fi";
import Button from "@/components/Button";

const programs = [
  {
    icon: FiRefreshCw,
    title: "Recycling Program",
    description:
      "Community collection hubs across Nairobi and Kisumu collect plastic waste which is processed into durable paving bricks and construction materials, creating local jobs and cleaner neighborhoods.",
  },
  {
    icon: FiShoppingBag,
    title: "Upcycling Initiative",
    description:
      "Women&apos;s groups are trained to weave waste plastic into handbags and mats. These products are sold to local tourist markets and exported through established supply chains.",
  },
  {
    icon: FiUsers,
    title: "Youth Employment",
    description:
      "We partner with local youth groups to run collection hubs, providing employment opportunities while tackling the plastic waste crisis in urban areas.",
  },
];

const faqs = [
  {
    question: "How do the collection hubs work?",
    answer:
      "Community collection hubs serve as drop-off points where residents can bring plastic waste. Youth groups manage these hubs, collecting and sorting materials before they are transported to processing facilities.",
  },
  {
    question: "What products are made from recycled plastic?",
    answer:
      "We produce durable paving bricks, construction blocks, and other building materials from recycled plastic. These products are stronger and cheaper than traditional alternatives.",
  },
  {
    question: "How can women's groups join the upcycling program?",
    answer:
      "We partner with established women&apos;s groups in urban and peri-urban areas. Contact us to learn about partnership opportunities and training schedules.",
  },
  {
    question: "Where are the products sold?",
    answer:
      "Our upcycled products are sold through local tourist markets, artisan shops, and export partnerships. The paving bricks are sold to construction companies and local governments.",
  },
];

const impact = [
  "Cleaner neighborhoods and reduced plastic waste",
  "Income generation for youth and women's groups",
  "Affordable building materials for communities",
  "Reduced landfill usage and environmental pollution",
  "Skills training and employment opportunities",
  "Links to local and international markets",
];

function FAQItem({ faq, index }: { faq: { question: string; answer: string }; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left cursor-pointer"
      >
        <h3 className="font-quattrocento text-lg font-bold text-accent">
          {faq.question}
        </h3>
        {isOpen ? (
          <FiChevronUp className="w-5 h-5 text-primary flex-shrink-0" />
        ) : (
          <FiChevronDown className="w-5 h-5 text-primary flex-shrink-0" />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 pb-6">
              <p className="font-sans text-accent3 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function WasteToWealthPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center">
        <Image
          src="/image2.jpg"
          alt="Recycling plastic waste"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-accent/90 via-accent/70 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="font-quattrocento text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Waste-to-Wealth Micro-Enterprises
            </h1>
            <p className="font-sans text-lg text-gray-200 leading-relaxed">
              Turning plastic waste into economic opportunities through community
              collection hubs, recycling, and upcycling initiatives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-quattrocento text-3xl font-bold text-accent mb-6">
                From Waste to Worth
              </h2>
              <div className="space-y-4 font-sans text-accent3 leading-relaxed">
                <p>
                  The plastic waste crisis in urban centers like Nairobi and Kisumu
                  presents both a challenge and an opportunity. We turn this waste
                  into wealth through community-driven micro-enterprises.
                </p>
                <p>
                  Our program establishes collection hubs where local youth groups
                  collect and sort plastic waste. This waste is then recycled into
                  building materials or upcycled by women&apos;s groups into
                  handbags and mats.
                </p>
                <p>
                  Every step creates jobs, cleans the environment, and generates
                  income for community members.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-[400px] rounded-xl overflow-hidden"
            >
              <Image
                src="/image3.jpg"
                alt="Handmade products"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-quattrocento text-3xl md:text-4xl font-bold text-accent mb-4">
              Our Programs
            </h2>
            <p className="font-sans text-accent3 max-w-2xl mx-auto">
              Three pillars of our waste-to-wealth approach.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-secondary/10 rounded-lg flex items-center justify-center mb-6">
                  <program.icon className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="font-quattrocento text-xl font-bold text-accent mb-3">
                  {program.title}
                </h3>
                <p className="font-sans text-accent3 leading-relaxed">
                  {program.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-20 bg-accent">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-quattrocento text-3xl font-bold text-white mb-6">
                Our Impact
              </h2>
              <p className="font-sans text-gray-200 mb-8 leading-relaxed">
                Every program creates lasting change for communities and the
                environment.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {impact.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-white">
                    <FiCheck className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="font-sans text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-[350px] rounded-xl overflow-hidden"
            >
              <Image
                src="/image7.jpg"
                alt="Community working together"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-quattrocento text-3xl font-bold text-accent mb-4">
              Start Your Waste-to-Wealth Journey
            </h2>
            <p className="font-sans text-accent3 max-w-2xl mx-auto mb-8">
              Whether you want to set up a collection hub, join our upcycling
              program, or partner with us, we would love to hear from you.
            </p>
            <Link href="/contact">
              <Button variant="primary">Get Involved</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-quattrocento text-3xl font-bold text-accent mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <FAQItem key={faq.question} faq={faq} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}