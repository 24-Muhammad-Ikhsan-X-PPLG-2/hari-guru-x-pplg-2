"use client";

import { FC } from "react";

type WantedProps = {
  rewardAmount: number;
  imageUrl: string;
};

const Wanted: FC<WantedProps> = ({ rewardAmount, imageUrl }) => {
  return (
    <div className="mt-3 flex">
      <div className="bg-[#ffe7c3] w-fit h-fit p-2">
        <h1 className="lg:text-3xl text-2xl text-center font-bold">WANTED</h1>
        <div className="flex items-center justify-center">
          <div className="bg-black w-1 h-4"></div>
          <div className="bg-black w-full h-1"></div>
          <div className="bg-black w-1 h-4"></div>
        </div>
        <img
          src={imageUrl}
          className="lg:w-32 w-24 mx-auto mt-2 border-4"
          alt=""
        />
        <p className="lg:text-2xl text-[18px] text-nowrap text-center font-bold mt-1">
          DEAD OR ALIVE
        </p>
        <p className="lg:text-xl text-base font-bold text-center mt-1">
          Reward
        </p>
        <p className="lg:text-xl text-base font-bold text-center">
          ${rewardAmount.toLocaleString("id-ID")}
        </p>
      </div>
    </div>
  );
};

export default Wanted;
