"use client";
import { useState } from "react";
import { useInView } from "react-intersection-observer";
import TechAnimatedCarousel from "./TechAnimatedCarousel";

export default function TechThatPowers() {
  const [threshold, setThreshold] = useState(0.8);

  const { ref, inView } = useInView({
    threshold,
    triggerOnce: false,
    onChange: (inView) => {
      if (inView) {
        setThreshold(0.5);
      } else {
        setThreshold(0.8);
      }
    },
  });
  return (
    <section className="hidden lg:flex  flex-row items-center justify-between gap-8">
      {/* Left Section */}
      <div className="flex flex-col gap-6  max-w-[400px] xl:max-w-[582px]">
        <h2 className="text-h2">
          Tech That Powers <span className="text-PC italic">Zedfo</span>
        </h2>
        <p className="text-body font-hind tracking-[0.01em] lg:tracking-normal text-ST ">
          Lorem ipsum dolor sit amet consectetur. Eget adipiscing feugiat risus
          mauris erat a justo adipiscing. Tempus tristique ut vel cras pharetra.
          Ac nunc fermentum integer felis consequat. Hendrerit aenean viverra eu
          justo ut
        </p>
        <div className="flex gap-4 ">
          <button className="bg-red-500 text-white px-6 py-2 rounded-md">
            Read More
          </button>
          <button className="bg-white border border-red-500 text-red-500 px-6 py-2 rounded-md">
            Get In Touch
          </button>
        </div>
      </div>

      {/* Right Section */}
      <TechAnimatedCarousel inView={inView} ref={ref} />
    </section>
  );
}
