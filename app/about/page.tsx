"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FiTarget, FiHeart, FiEye, FiUsers, FiAward, FiWind } from "react-icons/fi";
import Button from "@/components/Button";
import Link from "next/link";

const values = [
  {
    icon: FiHeart,
    title: "Community First",
    description:
      "We believe lasting change comes from within communities. Our programs build local capacity and ownership.",
  },
  {
    icon: FiWind,
    title: "Regenerative Approach",
    description:
      "We go beyond sustainability to restore ecosystems, enrich soils, and create net-positive environmental impact.",
  },
  {
    icon: FiUsers,
    title: "Collaborative Partnership",
    description:
      "We work alongside farmers, schools, youth groups, and women's cooperatives as equal partners in change.",
  },
  {
    icon: FiAward,
    title: "Proven Impact",
    description:
      "Every program is designed with measurable outcomes and monitored for real-world results.",
  },
];

const team = [
  {
    name: "Dr. Sarah Kemunto",
    role: "Executive Director",
    description:
      "Agricultural scientist with 15 years of experience in regenerative farming across East Africa.",
  },
  {
    name: "James Ochieng",
    role: "Programs Director",
    description:
      "Former smallholder farmer turned development specialist, passionate about rural empowerment.",
  },
  {
    name: "Grace Wanjiku",
    role: "Clean Energy Lead",
    description:
      "Engineer specializing in sustainable cookstove technology and clean energy solutions.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center">
        <Image
          src="/image6.jpg"
          alt="Community working together"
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
              About Mwangaza Green Initiative
            </h1>
            <p className="font-sans text-lg text-gray-200 leading-relaxed">
              We are a Kenyan NGO dedicated to regenerating ecosystems while
              creating economic opportunities for communities across the nation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <FiEye className="w-6 h-6 text-primary" />
              </div>
              <h2 className="font-quattrocento text-2xl font-bold text-accent mb-4">
                Our Vision
              </h2>
              <p className="font-sans text-accent3 leading-relaxed">
                A Kenya where communities thrive through regenerative practices,
                where waste becomes wealth, and where every family has access to
                clean energy. We envision a nation leading Africa&apos;s green
                transformation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6">
                <FiTarget className="w-6 h-6 text-secondary" />
              </div>
              <h2 className="font-quattrocento text-2xl font-bold text-accent mb-4">
                Our Mission
              </h2>
              <p className="font-sans text-accent3 leading-relaxed">
                To empower Kenyan communities with practical, sustainable solutions
                in agriculture, waste management, and energy that protect the
                environment while building economic resilience from the ground up.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-quattrocento text-3xl font-bold text-accent mb-6">
                Our Story
              </h2>
              <div className="space-y-4 font-sans text-accent3 leading-relaxed">
                <p>
                  Mwangaza Green Initiative was founded in 2018 by a group of
                  agricultural scientists, environmental educators, and community
                  organizers who saw an urgent need to change how Kenya relates
                  to its land and resources.
                </p>
                <p>
                  We started with a simple question: how can we help communities
                  escape the cycle of extractive farming while building economic
                  opportunities that last? The answer led us to regenerative
                  agriculture.
                </p>
                <p>
                  Today, we work across the Rift Valley, Eastern region, and urban
                  centers like Nairobi and Kisumu, implementing programs that
                  transform lives while healing the environment.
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
                src="/image7.jpg"
                alt="Team in the field"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-quattrocento text-3xl md:text-4xl font-bold text-accent mb-4">
              Our Values
            </h2>
            <p className="font-sans text-accent3 max-w-2xl mx-auto">
              The principles that guide everything we do.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-quattrocento text-lg font-bold text-accent mb-3">
                  {value.title}
                </h3>
                <p className="font-sans text-accent3 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-accent">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-quattrocento text-3xl md:text-4xl font-bold text-white mb-4">
              Our Team
            </h2>
            <p className="font-sans text-gray-300 max-w-2xl mx-auto">
              Dedicated professionals passionate about Kenya&apos;s green future.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-accent2 rounded-xl p-8"
              >
                <h3 className="font-quattrocento text-xl font-bold text-white mb-2">
                  {member.name}
                </h3>
                <p className="font-sans text-primary font-medium text-sm mb-4">
                  {member.role}
                </p>
                <p className="font-sans text-gray-300 text-sm leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            ))}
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
              Join Us in Building a Greener Kenya
            </h2>
            <p className="font-sans text-accent3 max-w-2xl mx-auto mb-8">
              Whether you want to partner with us, volunteer your time, or learn
              more about our programs, we would love to connect.
            </p>
            <Link href="/contact">
              <Button variant="primary">Get in Touch</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}