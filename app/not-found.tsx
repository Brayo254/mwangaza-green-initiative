"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { FiHome, FiArrowLeft } from "react-icons/fi";
import Button from "@/components/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-accent flex items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-quattrocento text-[12rem] md:text-[16rem] font-bold text-white leading-none">
            404
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="font-quattrocento text-3xl md:text-4xl font-bold text-white mb-4">
            Page Not Found
          </h2>
          <p className="font-sans text-gray-300 text-lg max-w-md mx-auto">
            The page you are looking for has been moved, deleted, or never
            existed. Let us help you find what you need.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Link href="/">
            <Button variant="primary">
              <FiHome className="w-5 h-5" />
              Back to Home
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="secondary">
              <FiArrowLeft className="w-5 h-5" />
              Contact Us
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}