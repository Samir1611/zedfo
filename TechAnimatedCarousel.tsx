"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";

interface cardsProps {
  id: number;
  img?: string;
  name?: string;
  designation?: string;
  isFinal?: boolean;
}

const cards: cardsProps[] = [
  { id: 1, img: "/TechImg1.png", name: "Name", designation: "Designation" },
  { id: 2, img: "/TechImg2.png", name: "Name", designation: "Designation" },
  { id: 3, img: "/TechImg3.png", name: "Name", designation: "Designation" },
  { id: 4, img: "/TechImg4.png", name: "Name", designation: "Designation" },
  { id: 5, img: "/TechImg5.png", name: "Name", designation: "Designation" },
  { id: 6, img: "/TechImg6.png", name: "Name", designation: "Designation" },
  { id: 7, img: "/TechImg7.png", name: "Name", designation: "Designation" },
  { id: 8, isFinal: true },
];

const sizes = [
  (isFinal: boolean) => `w-[254px] h-[333px] ${isFinal ? "p-0" : "p-[25px]"}`,
  (isFinal: boolean) => `w-[174px] h-[333px] ${isFinal ? "p-0" : "p-[25px]"}`,
  (isFinal: boolean) => `w-[123px] h-[333px] ${isFinal ? "p-0" : "p-[25px]"}`,
];

export default function TechAnimatedCarousel({
  inView,
  ref,
}: {
  inView: boolean;
  ref: any;
}) {
  const [startIndex, setStartIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  const [visibleCards, setVisibleCards] = useState(
    cards.slice(0, 4).map((c: cardsProps, idx: number) => ({
      ...c,
      widthClass: sizes[Math.min(idx, 2)](c.isFinal ?? false),
    }))
  );

  const [slideX, setSlideX] = useState(0);
  const [finalPhase, setFinalPhase] = useState("normal");

  const [animating, setAnimating] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const animRef = useRef(false);

  const GAP_PX = 16;
  const ANIMATION_DURATION = 0.8;
  const DURATION = ANIMATION_DURATION * 1000;
  const slideDuration = 2400;

  const handleNext = () => {
    if (animRef.current) return;
    if (startIndex >= cards.length - 3) return;

    const firstEl = trackRef.current?.querySelector(".visible-card");
    const firstWidth = (firstEl as HTMLElement | null)?.offsetWidth ?? 254; // fallback to  largest width
    const shift = firstWidth + GAP_PX;

    animRef.current = true;
    setAnimating(true);
    setSlideX(-shift);

    // after translate completes: swap visible cards and reset transform instantly
    setTimeout(() => {
      const newStart = startIndex + 1;

      // if we reached final CPT stage use special width layout
      if (newStart === cards.length - 3) {
        setVisibleCards([
          { ...cards[cards.length - 3], widthClass: sizes[2](false) },
          { ...cards[cards.length - 2], widthClass: sizes[1](false) },
          { ...cards[cards.length - 1], widthClass: sizes[0](true) },
        ]);
      } else {
        setVisibleCards(
          cards.slice(newStart, newStart + 4).map((c, idx) => ({
            ...c,
            widthClass: sizes[Math.min(idx, 2)](c.isFinal ?? false),
          }))
        );
      }

      setStartIndex(newStart);

      setSlideX(0);
      setAnimating(false);
      animRef.current = false;
    }, DURATION);
  };
  useLayoutEffect(() => {
    if (!inView) {
      setHovered(false);
      return;
    }
    if (!hovered) {
      return;
    }

    const t = setInterval(() => {
      handleNext();
    }, slideDuration);

    return () => clearInterval(t);
  }, [inView, hovered, startIndex]);
  const isFinalStage = visibleCards.slice(0, 3).some((c) => c.isFinal);

  // Phase handling
  useLayoutEffect(() => {
    if (isFinalStage && finalPhase === "normal") {
      const t = setTimeout(() => {
        setFinalPhase("secondBig");
      }, slideDuration);
      return () => clearTimeout(t);
    }
  }, [isFinalStage, finalPhase]);

  useLayoutEffect(() => {
    if (finalPhase === "secondBig") {
      const t = setTimeout(() => {
        setFinalPhase("thirdBig");
      }, slideDuration);
      return () => clearTimeout(t);
    }
  }, [finalPhase]);
  // Reset after final phase completes
  useLayoutEffect(() => {
    if (finalPhase === "thirdBig") {
      const t = setTimeout(() => {
        // reset  instantly
        setStartIndex(0);
        setVisibleCards(
          cards.slice(0, 4).map((c, idx) => ({
            ...c,
            widthClass: sizes[Math.min(idx, 2)](c.isFinal ?? false),
          }))
        );
        setFinalPhase("normal");
        setSlideX(0);
        setAnimating(false);
        animRef.current = false;
      }, slideDuration);
      return () => clearTimeout(t);
    }
  }, [finalPhase]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => {
        setHovered(true);
        handleNext();
      }}
      className="relative w-[600px] overflow-hidden flex"
    >
      <motion.div
        ref={trackRef}
        className="flex gap-4 items-end"
        animate={inView ? { x: slideX } : { x: 0 }}
        transition={{
          duration: animating ? ANIMATION_DURATION : 0,
          ease: "easeInOut",
        }}
      >
        {visibleCards.map((card, pos) => {
          const SLOT_WIDTHS_NORMAL = [254, 174, 123];
          const SLOT_WIDTHS_SECONDFINAL = [123, 254, 174];
          const SLOT_WIDTHS_FINAL = [123, 174, 254];
          let SLOT_WIDTHS;
          if (!isFinalStage) SLOT_WIDTHS = SLOT_WIDTHS_NORMAL;
          else if (finalPhase === "secondBig")
            SLOT_WIDTHS = SLOT_WIDTHS_SECONDFINAL;
          else if (finalPhase === "thirdBig") SLOT_WIDTHS = SLOT_WIDTHS_FINAL;
          else SLOT_WIDTHS = SLOT_WIDTHS_NORMAL;

          let targetWidth = SLOT_WIDTHS[pos] ?? 80;
          if (animating) {
            if (pos === 1) targetWidth = SLOT_WIDTHS[0];
            if (pos === 2) targetWidth = SLOT_WIDTHS[1];
            if (pos === 3) targetWidth = SLOT_WIDTHS[2];
            if (pos === 4) targetWidth = SLOT_WIDTHS[3];
          }

          return (
            <motion.div
              key={card.id ?? `final-${pos}`}
              style={{ right: "-10px" }}
              className="visible-card flex flex-col justify-end items-start flex-shrink-0 rounded-2xl relative overflow-hidden"
              initial={false}
              animate={{
                width: targetWidth,
                height: 333,
                padding: card.isFinal ? 0 : 25,
              }}
              transition={{
                duration: animating ? ANIMATION_DURATION : 0,
                ease: "easeInOut",
              }}
            >
              {card.isFinal ? (
                <ContactCard />
              ) : (
                <>
                  <Image
                    priority
                    width={1000}
                    height={1000}
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(255, 255, 255, 0.00) 36%, rgba(132, 135, 136, 0.41) 66.5%, rgba(1, 7, 9, 0.85) 88.5%)",
                    }}
                    src={card.img ?? "/placeholder.png"}
                    alt={card.name ?? "Tech image"}
                    className="absolute inset-0 w-full h-full object-cover rounded-[19px]"
                  />
                  {(pos === 0 || pos === 1) && (
                    <div className="relative z-10 flex justify-between w-full text-white ">
                      <div className="flex flex-col">
                        <p className="font-bold">{card.name}</p>
                        <p className="text-sm opacity-80">{card.designation}</p>
                      </div>
                      <Image
                        priority
                        src="/linkedin.png"
                        alt="LinkedIn"
                        width={28}
                        height={28}
                        className="h-7 w-7 my-2"
                      />
                    </div>
                  )}
                </>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

const ContactCard = ({ title = "Are you our next hire?" }) => (
  <div className="w-full h-full overflow-hidden bg-white border-2 border-purple-200 flex items-center justify-center">
    <div className="p-6 text-center">
      <h3 className="text-2xl font-bold text-purple-900 mb-4">{title}</h3>
      <button className="px-6 py-3 bg-purple-700 text-white rounded-lg font-medium hover:bg-purple-800 transition-colors flex items-center gap-2">
        Get In Touch <span aria-hidden>→</span>
      </button>
    </div>
  </div>
);
