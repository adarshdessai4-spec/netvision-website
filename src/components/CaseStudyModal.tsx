"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import type { Project } from "./ProjectGallery";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [carouselIndex, setCarouselIndex] = useState(0);

  const images = project?.images ?? (project ? [project.image] : []);
  const hasSpecs = project?.specs && Object.keys(project.specs).length > 0;

  const nextSlide = () => setCarouselIndex((i) => (i + 1) % images.length);
  const prevSlide = () => setCarouselIndex((i) => (i - 1 + images.length) % images.length);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="glass rounded-2xl border border-white/10 max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-white/95 backdrop-blur-xl shadow-2xl"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-[#1A2E5A]/10 bg-white/80 backdrop-blur-md">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1A2E5A]">
                {project.name}
              </h2>
              <p className="text-sm text-[#1A2E5A]/60 mt-1">{project.category}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#1A2E5A]/70 hover:bg-[#1A2E5A]/5 hover:text-[#1A2E5A] transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 space-y-8">
            {/* Image Carousel */}
            <div className="relative rounded-xl overflow-hidden bg-[#1A2E5A]/5 aspect-video">
              <AnimatePresence mode="wait">
                <motion.img
                  key={carouselIndex}
                  src={images[carouselIndex]}
                  alt={`${project.name} - Image ${carouselIndex + 1}`}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>

              {images.length > 1 && (
                <>
                  <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-[#1A2E5A] hover:bg-[#FF8C00] hover:text-white transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-[#1A2E5A] hover:bg-[#FF8C00] hover:text-white transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCarouselIndex(i)}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          i === carouselIndex ? "bg-[#FF8C00]" : "bg-white/50"
                        }`}
                        aria-label={`Go to image ${i + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Project Description */}
            <div>
              <h3 className="font-heading text-lg font-semibold text-[#1A2E5A] mb-3">
                Project Overview
              </h3>
              <p className="text-[#1A2E5A]/70 leading-[1.625]">
                {project.description}
              </p>
            </div>

            {/* Technical Specs Table - for LED projects */}
            {hasSpecs && project.specs && (
              <div>
                <h3 className="font-heading text-lg font-semibold text-[#1A2E5A] mb-3">
                  Technical Specifications
                </h3>
                <div className="rounded-xl glass-subtle border border-[#1A2E5A]/10 overflow-hidden">
                  <table className="w-full text-sm">
                    <tbody>
                      {project.specs.pixelPitch && (
                        <tr className="border-b border-[#1A2E5A]/10">
                          <td className="px-4 py-3 text-[#1A2E5A]/80 font-medium">
                            Pixel Pitch
                          </td>
                          <td className="px-4 py-3 text-[#1A2E5A] font-semibold">
                            {project.specs.pixelPitch}
                          </td>
                        </tr>
                      )}
                      {project.specs.transparency && (
                        <tr className="border-b border-[#1A2E5A]/10">
                          <td className="px-4 py-3 text-[#1A2E5A]/80 font-medium">
                            Transparency
                          </td>
                          <td className="px-4 py-3 text-[#1A2E5A] font-semibold">
                            {project.specs.transparency}
                          </td>
                        </tr>
                      )}
                      {project.specs.brightness && (
                        <tr>
                          <td className="px-4 py-3 text-[#1A2E5A]/80 font-medium">
                            Brightness (Nits)
                          </td>
                          <td className="px-4 py-3 text-[#1A2E5A] font-semibold">
                            {project.specs.brightness}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Client Testimony */}
            {project.testimony && (
              <div className="rounded-xl bg-[#1A2E5A]/5 border border-[#1A2E5A]/10 p-6">
                <blockquote className="text-[#1A2E5A]/80 leading-[1.625] italic">
                  &ldquo;{project.testimony}&rdquo;
                </blockquote>
                {project.testimonialAuthor && (
                  <cite className="mt-6 block text-sm font-semibold text-[#1A2E5A] not-italic">
                    — {project.testimonialAuthor}
                  </cite>
                )}
              </div>
            )}

            {/* Request Similar Solution */}
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-xl bg-[#FF8C00] text-white font-semibold hover:bg-[#E67D00] transition-colors btn-primary-orange"
            >
              Request Similar Solution
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
