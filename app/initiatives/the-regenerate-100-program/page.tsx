"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { FiArrowRight, FiDroplet, FiSun, FiUsers, FiCheck, FiChevronUp, FiChevronDown } from "react-icons/fi";
import Button from "@/components/Button";

const features = [
  {
    icon: FiSun,
    title: "Cover Cropping & Intercropping",
    description:
      "We train farmers to use nitrogen-fixing plants like legumes to naturally enrich soil without chemical fertilizers, improving yields sustainably.",
  },
  {
    icon: FiDroplet,
    title: "Water Harvesting",
    description:
      "Building low-cost sand dams and installing drip irrigation systems enables dry-season farming, ensuring food security year-round.",
  },
  {
    icon: FiUsers,
    title: "Community Training",
    description:
      "Our field officers work directly with smallholder farmers in the Rift Valley and Eastern regions, providing hands-on training and ongoing support.",
  },
];

const faqs = [
  {
    question: "What is regenerative agriculture?",
    answer:
      "Regenerative agriculture is a farming approach that goes beyond sustainability to actively restore and improve the ecosystem. It focuses on building healthy soil, increasing biodiversity, and sequestering carbon while producing food.",
  },
  {
    question: "Who can join the Regenerate 100 Program?",
    answer:
      "Smallholder farmers in the Rift Valley and Eastern regions of Kenya who are interested in transitioning from extractive farming practices to regenerative agroecology. We welcome farmers of all experience levels.",
  },
  {
    question: "What support do participants receive?",
    answer:
      "Participants receive comprehensive training on cover cropping, intercropping, and water harvesting techniques. We also provide ongoing mentorship and access to resources like seeds and irrigation equipment.",
  },
  {
    question: "How long does the program last?",
    answer:
      "The program runs on a seasonal basis, typically spanning two growing seasons. This allows farmers to implement what they learn and see results before the next season begins.",
  },
];

const outcomes = [
  "Improved soil fertility and structure",
  "Reduced dependence on chemical fertilizers",
  "Year-round farming through water harvesting",
  "Increased crop yields and diversity",
  "Better resilience to drought conditions",
  "Additional income from cover crops",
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

export default function Regenerate100Page() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center">
        <Image
          src="/image1.jpg"
          alt="Regenerative agriculture field"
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
              Regenerate 100 Program
            </h1>
            <p className="font-sans text-lg text-gray-200 leading-relaxed">
              Transforming smallholder farms across Kenya through regenerative
              agroecology, cover cropping, and water harvesting techniques.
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
                Growing Farmers, Healing Land
              </h2>
              <div className="space-y-4 font-sans text-accent3 leading-relaxed">
                <p>
                  The Regenerate 100 Program works with smallholder farmers in the
                  Rift Valley and Eastern regions of Kenya to transition from
                  extractive farming to regenerative agroecology.
                </p>
                <p>
                  We believe that when farmers understand the science behind
                  healthy soil and have practical tools, they become stewards of
                  the land that sustains them.
                </p>
                <p>
                  Our approach combines traditional knowledge with modern
                  techniques, ensuring solutions that work for local conditions
                  and contexts.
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
                src="/image10.jpg"
                alt="Farmer in field"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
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
              What We Offer
            </h2>
            <p className="font-sans text-accent3 max-w-2xl mx-auto">
              Practical training and resources to transform farming practices.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-quattrocento text-xl font-bold text-accent mb-3">
                  {feature.title}
                </h3>
                <p className="font-sans text-accent3 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-quattrocento text-3xl font-bold text-white mb-6">
                Program Outcomes
              </h2>
              <p className="font-sans text-gray-200 mb-8 leading-relaxed">
                Farmers who complete our program see measurable improvements in
                their land, yields, and livelihoods.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {outcomes.map((outcome) => (
                  <div
                    key={outcome}
                    className="flex items-center gap-3 text-white"
                  >
                    <FiCheck className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="font-sans text-sm">{outcome}</span>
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
                src="/image8.jpg"
                alt="Healthy crops"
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
              Ready to Transform Your Farm?
            </h2>
            <p className="font-sans text-accent3 max-w-2xl mx-auto mb-8">
              Join hundreds of farmers who are regenerating their land and building
              sustainable livelihoods.
            </p>
            <Link href="/contact">
              <Button variant="primary">Apply Now</Button>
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