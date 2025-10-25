import { Link } from "react-router-dom";

import IconCup from "../../assets/icon_cup.png";
import IconKnife from "../../assets/icon_knife.png";
import BodyImage from "../../assets/images/d01.jpg";

import meal3 from "../../assets/images/d01.jpg";
import meal7 from "../../assets/images/d02.jpg";
import meal4 from "../../assets/images/l01.jpg";
import meal6 from "../../assets/images/l02.jpg";
import meal2 from "../../assets/images/l03.jpg";
import {
  default as meal1,
  default as meal5,
} from "../../assets/images/m01.jpg";
import meal8 from "../../assets/images/s01.jpg";
import Chart from "./components/LineChart";

const HomePage = () => {
  const meals = [
    {
      id: 1,
      image: meal1,
      time: "05.21.Morning",
      category: "morning",
    },
    {
      id: 2,
      image: meal2,
      time: "05.21.Lunch",
      category: "lunch",
    },
    {
      id: 3,
      image: meal3,
      time: "05.21.Dinner",
      category: "dinner",
    },
    {
      id: 4,
      image: meal4,
      time: "05.21.Snack",
      category: "snack",
    },
    {
      id: 5,
      image: meal5,
      time: "05.20.Morning",
      category: "morning",
    },
    {
      id: 6,
      image: meal6,
      time: "05.20.Lunch",
      category: "lunch",
    },
    {
      id: 7,
      image: meal7,
      time: "05.20.Dinner",
      category: "dinner",
    },
    {
      id: 8,
      image: meal8,
      time: "05.20.Snack",
      category: "snack",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        <div className="relative h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] xl:h-[450px]">
          <img
            src={BodyImage}
            alt="Body"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <svg
                className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40"
                viewBox="0 0 160 160"
              >
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3"
                  opacity="0.3"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeDasharray="440"
                  strokeDashoffset="110"
                  transform="rotate(-90 80 80)"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <div className="text-sm sm:text-base md:text-lg">05/21</div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-medium">
                  75%
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative bg-[#2E2E2E] h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] xl:h-[450px]">
          <Chart />
        </div>
      </section>

      <section className="container mx-auto px-4 py-6 sm:py-8 md:py-10">
        <div className="grid grid-cols-4 gap-2 sm:gap-3 md:gap-4 max-w-2xl mx-auto">
          <Link
            to="/meals/morning"
            className="flex flex-col items-center group"
          >
            <div className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 bg-gradient-to-r from-[#FFCC21] to-[#FF963C] clip-hexagon flex items-center justify-center mb-1 sm:mb-2 hover:opacity-90 transition-opacity">
              <div className="text-center">
                <img
                  src={IconKnife}
                  alt="Morning"
                  className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 mx-auto"
                />
                <span className="text-[10px] sm:text-xs md:text-sm text-white block mt-1">
                  Morning
                </span>
              </div>
            </div>
          </Link>

          <Link to="/meals/lunch" className="flex flex-col items-center group">
            <div className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 bg-gradient-to-r from-[#FFCC21] to-[#FF963C] clip-hexagon flex items-center justify-center mb-1 sm:mb-2 hover:opacity-90 transition-opacity">
              <div className="text-center">
                <img
                  src={IconKnife}
                  alt="Lunch"
                  className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 mx-auto"
                />
                <span className="text-[10px] sm:text-xs md:text-sm text-white block mt-1">
                  Lunch
                </span>
              </div>
            </div>
          </Link>

          <Link to="/meals/dinner" className="flex flex-col items-center group">
            <div className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 bg-gradient-to-r from-[#FFCC21] to-[#FF963C] clip-hexagon flex items-center justify-center mb-1 sm:mb-2 hover:opacity-90 transition-opacity">
              <div className="text-center">
                <img
                  src={IconKnife}
                  alt="Dinner"
                  className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 mx-auto"
                />
                <span className="text-[10px] sm:text-xs md:text-sm text-white block mt-1">
                  Dinner
                </span>
              </div>
            </div>
          </Link>

          <Link to="/meals/snack" className="flex flex-col items-center group">
            <div className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 bg-gradient-to-r from-[#FFCC21] to-[#FF963C] clip-hexagon flex items-center justify-center mb-1 sm:mb-2 hover:opacity-90 transition-opacity">
              <div className="text-center">
                <img
                  src={IconCup}
                  alt="Snack"
                  className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 mx-auto"
                />
                <span className="text-[10px] sm:text-xs md:text-sm text-white block mt-1">
                  Snack
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section className="container pb-8 max-w-7xl m-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 md:gap-3 lg:gap-4">
          {meals.map((meal) => (
            <div
              key={meal.id}
              className="relative aspect-square overflow-hidden group cursor-pointer rounded-sm"
            >
              <img
                src={meal.image}
                alt={meal.time}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute bottom-0 left-0 bg-[#FFCC21] text-white px-2 py-1 sm:px-3 sm:py-2 text-[10px] sm:text-xs font-medium">
                {meal.time}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-6 sm:mt-8">
          <button className="bg-gradient-to-r from-[#FFCC21] to-[#FF963C] text-white px-8 sm:px-12 md:px-16 py-2 sm:py-3 rounded text-sm sm:text-base hover:opacity-90 transition-opacity">
            記録をもっと見る
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
