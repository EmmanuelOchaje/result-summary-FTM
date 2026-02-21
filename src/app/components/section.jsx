import React from "react";
import data from "../components/data.json";
import Image from "next/image";
import memory from "../../images/icon-memory.svg";
import reaction from "../../images/icon-reaction.svg";
import verbal from "../../images/icon-verbal.svg";
import visual from "../../images/icon-visual.svg";

const stuff = [
  {
    color: "ffb01f",
    src: memory,
    bg: "fff6f7",
  },
  {
    color: "ff5757",
    src: reaction,
    bg: "fffaf4",
  },
  {
    color: "00bd91",
    src: verbal,
    bg: "f2fdf9",
  },
  {
    color: "1125d4",
    src: visual,
    bg: "f4f4fe",
  },
];

const Section = (props) => {
  return (
    <div className="min-h-screen justify-center bg-[#ebf1ff]  items-center md:flex">
      <div className=" bg-white justify-center rounded-4xl md:flex w-fit h-fit">
        <div className="bg-[#503af5] shadow-2xl text-center text-white p-10 md:rounded-4xl rounded-b-4xl">
          <h3 className="font-bold text-xl mb-6 opacity-70 capitalize">
            Your result
          </h3>
          <div className="rounded-full w-50 h-50 mx-auto flex justify-center mb-4 bg bg-linear-to-b from-[#472cdb] to-transparent items-center flex-col p-5">
            <span className="text-6xl font-bold">76</span>
            <span className="text-xl font-bold tracking-wider opacity-60">
              of 100
            </span>
          </div>
          <p className="font-bold tracking-wider text-2xl mb-2">Great</p>
          <p className="text-lg md:w-67 opacity-75">
            You scored higher than 65% of the people who have taken this tests.
          </p>
        </div>
        <div className="px-10 md:rounded-r-4xl flex flex-col justify-center py-5">
          <h3 className="text-xl font-extrabold text-[#303b5a]">Summary</h3>
          <div className="mt-3">
            {data.map((item, index) => (
              <div
                key={index}
                className="flex p-4 gap-10 md:gap-20 rounded-xl justify-between mb-2"
                style={{ backgroundColor: `#${stuff[index].bg}` }}
              >
                <p
                  className={`flex gap-3 text-md font-medium`}
                  style={{ color: `#${stuff[index].color}` }}
                >
                  <Image src={stuff[index].src} className="w-6 h-6" />
                  {item.category}
                </p>
                <p className="font-bold text-[#303b5a]">
                  {item.score} <span className="opacity-50">/ 100</span>
                </p>
              </div>
            ))}
            <button className="bg-[#303b5a] md:py-3 p-5 rounded-full mx-auto mt-4 md:mt-8 w-full text-white text-xl font-medium">
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section;
