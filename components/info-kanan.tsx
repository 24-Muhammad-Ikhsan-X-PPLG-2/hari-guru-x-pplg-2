"use client";
import { useEffect, useRef, useState } from "react";
import Wanted from "./wanted";
import { AnimatePresence, motion } from "motion/react";
import { ChevronRightIcon, ChevronLeftIcon } from "@heroicons/react/24/solid";

const InfoKanan = () => {
  const [imgCount, setImgCount] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const imgCountRef = useRef(0);
  const images = [
    "https://res.cloudinary.com/dwg4y9hxi/image/upload/v1764005795/1_rjtpwi.webp",
    "https://res.cloudinary.com/dwg4y9hxi/image/upload/v1764005795/2_vugwdg.webp",
    "https://res.cloudinary.com/dwg4y9hxi/image/upload/v1764005801/3_xolvhy.webp",
    "https://res.cloudinary.com/dwg4y9hxi/image/upload/v1764005797/4_ver7uq.webp",
    "https://res.cloudinary.com/dwg4y9hxi/image/upload/v1764005796/5_pt9iij.webp",
    "https://res.cloudinary.com/dwg4y9hxi/image/upload/v1764005799/6_es6try.webp",
    "https://res.cloudinary.com/dwg4y9hxi/image/upload/v1764005798/7_i44bs3.webp",
    "https://res.cloudinary.com/dwg4y9hxi/image/upload/v1764005800/8_r5gf4t.webp",
  ];
  useEffect(() => {
    setLoaded(false);
  }, [loaded]);
  useEffect(() => {
    imgCountRef.current = imgCount;
  }, [imgCount]);
  useEffect(() => {
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);
  useEffect(() => {
    const interval = setInterval(() => {
      handleNextImg();
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  const handleNextImg = () => {
    if (imgCountRef.current >= 8) {
      setImgCount(1);
    } else {
      setImgCount((prev) => prev + 1);
    }
  };
  const handlePrevImg = () => {
    if (imgCountRef.current <= 1) {
      setImgCount(3);
    } else {
      setImgCount((prev) => prev - 1);
    }
  };
  return (
    <div className="lg:w-[40%] w-full border-t-4 lg:border-t-0 h-fit">
      <div className="p-3">
        <h1 className="lg:text-5xl text-4xl drop-shadow-lg text-center">
          INFO BOARD
        </h1>
        <div className="flex items-center gap-10 justify-center">
          <Wanted
            imageUrl="https://res.cloudinary.com/dwg4y9hxi/image/upload/v1764005761/pak-dicky_gbxnl3.png"
            rewardAmount={2000000}
          />
          <Wanted
            imageUrl="https://res.cloudinary.com/dwg4y9hxi/image/upload/v1764005761/riki_hxvylo.png"
            rewardAmount={1}
          />
        </div>
      </div>
      <div className="border-t-4 p-3 mt-5 mb-20 md:mb-0">
        <h1 className="text-5xl drop-shadow-lg text-center mb-4">More News</h1>
        <div className="w-full h-72 relative overflow-hidden">
          <div className="absolute z-9 w-full h-full flex justify-between items-center p-4 text-white">
            <div className="bg-gray-500/50 backdrop-filter backdrop-blur-xl rounded-full w-10 h-10 flex justify-center items-center cursor-pointer">
              <ChevronLeftIcon
                className="w-6 h-6 m-auto"
                onClick={handlePrevImg}
              />
            </div>
            <div
              className="bg-gray-500/50 backdrop-filter backdrop-blur-xl rounded-full w-10 h-10 flex justify-center items-center cursor-pointer"
              onClick={handleNextImg}
            >
              <ChevronRightIcon className="w-6 h-6 m-auto" />
            </div>
          </div>
          <div className="">
            <AnimatePresence mode="wait">
              <motion.img
                onLoad={() => setLoaded(true)}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                key={`img-${imgCount}`}
                exit={{ opacity: 0, x: -50 }}
                src={`${images[imgCount - 1]}`}
                className={`w-full h-72 md:h-96 object-cover object-center rounded-xl shadow-2xl`}
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoKanan;
