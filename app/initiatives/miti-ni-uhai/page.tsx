"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { FiArrowRight, FiBook, FiDroplet, FiSun, FiCheck } from "react-icons/fi";
import Button from "@/components/Button";

const components = [
  {
    icon: FiSun,
    title: "Greening",
    description:
      "Planting indigenous, drought-resistant trees like Acacia and Baobab on school grounds. These trees are adapted to local conditions and require minimal maintenance.",
  },
  {
    icon: FiBook,
    title: "Curriculum Integration",
    description:
      "Creating a STEM-based curriculum where students measure carbon absorption and biodiversity growth, turning school grounds into open-air laboratories.",
  },
  {
    icon: FiDroplet,
    title: "Nutrition",
    description:
      "Intercropping forests with fruit trees like mangoes and avocados to provide supplementary nutrition for school lunches.",
  },
];

const faqs = [
  {
    question: "What is the Miti Ni Uhai Schools Project?",
    answer:
      "Miti Ni Uhai (Trees are Life) is our environmental education initiative that partners with primary schools across Kenya to establish School Forests. These forests combine indigenous trees, fruit trees, and hands-on learning.",
  },
  {
    question: "Which schools can participate?",
    answer:
      "We work with primary schools across Kenya that have available land for planting and are committed to integrating environmental education into their curriculum.",
  },
  {
    question: "What trees are planted?",
    answer:
      "We plant indigenous, drought-resistant trees like Acacia and Baobab for the forest, along with fruit trees like mangoes and avocados for nutrition.",
  },
  {
    question: "How does curriculum integration work?",
    answer:
      "We work with teachers to develop STEM-based lessons where students measure carbon absorption, track biodiversity, and learn about ecosystems. The school forest becomes a living classroom.",
  },
];

const benefits = [
  "Environmental education through hands-on learning",
  "Supplementary nutrition from fruit trees",
  "Shaded outdoor learning spaces",
  "Increased biodiversity on school grounds",
  "Carbon sequestration tracking by students",
  "Pride in school environment",
];

export default function MitiNiUhaiPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center">
        <Image
          src="/image4.jpg"
          alt="School forest"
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
              Miti Ni Uhai Schools Project
            </h1>
            <p className="font-sans text-lg text-gray-200 leading-relaxed">
              Trees are Life - Transforming school grounds into forests of learning,
              nutrition, and environmental stewardship.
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
                Growing Future Generations
              </h2>
              <div className="space-y-4 font-sans text-accent3 leading-relaxed">
                <p>
                  The Miti Ni Uhai (Trees are Life) Schools Project partners with
                  primary schools across Kenya to establish School Forests that
                  serve as living classrooms, nutrition sources, and environmental
                  treasures.
                </p>
                <p>
                  We have partnered with over 200 schools, transforming bare school
                  grounds into thriving ecosystems where students learn about
                  sustainability while contributing to Kenya&apos;s reforestation
                  goals.
                </p>
                <p>
                  Every School Forest combines indigenous trees, fruit trees, and
                  hands-on environmental education to create lasting impact.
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
                src="/image5.jpg"
                alt="Students with trees"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Components */}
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
              Three Components
            </h2>
            <p className="font-sans text-accent3 max-w-2xl mx-auto">
              Every School Forest integrates environmental education, nutrition, and
              greening.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {components.map((component, index) => (
              <motion.div
                key={component.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-success/10 rounded-lg flex items-center justify-center mb-6">
                  <component.icon className="w-7 h-7 text-success" />
                </div>
                <h3 className="font-quattrocento text-xl font-bold text-accent mb-3">
                  {component.title}
                </h3>
                <p className="font-sans text-accent3 leading-relaxed">
                  {component.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-success">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-quattrocento text-3xl font-bold text-white mb-6">
                Benefits for Schools
              </h2>
              <p className="font-sans text-gray-200 mb-8 leading-relaxed">
                School Forests create lasting value for students, teachers, and the
                entire school community.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-3 text-white"
                  >
                    <FiCheck className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="font-sans text-sm">{benefit}</span>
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
                src="/image6.jpg"
                alt="Planting trees"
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
              Bring a Forest to Your School
            </h2>
            <p className="font-sans text-accent3 max-w-2xl mx-auto mb-8">
              Join over 200 schools that are transforming their grounds and
              inspiring the next generation of environmental stewards.
            </p>
            <Link href="/contact">
              <Button variant="primary">Partner With Us</Button>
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
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 shadow-sm border border-gray-100"
              >
                <h3 className="font-quattrocento text-lg font-bold text-accent mb-2">
                  {faq.question}
                </h3>
                <p className="font-sans text-accent3 leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}