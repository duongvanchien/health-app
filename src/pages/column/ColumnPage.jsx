import { useState } from "react";

import column1 from "../../assets/images/column-1.jpg";
import column2 from "../../assets/images/column-2.jpg";
import column3 from "../../assets/images/column-3.jpg";
import column4 from "../../assets/images/column-4.jpg";
import column5 from "../../assets/images/column-5.jpg";
import column6 from "../../assets/images/column-6.jpg";
import column7 from "../../assets/images/column-7.jpg";
import column8 from "../../assets/images/column-8.jpg";

const ColumnPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    {
      id: "column",
      title: "RECOMMENDED COLUMN",
      subtitle: "オススメ",
    },
    {
      id: "diet",
      title: "RECOMMENDED DIET",
      subtitle: "ダイエット",
    },
    {
      id: "beauty",
      title: "RECOMMENDED BEAUTY",
      subtitle: "美容",
    },
    {
      id: "health",
      title: "RECOMMENDED HEALTH",
      subtitle: "健康",
    },
  ];

  const articles = [
    {
      id: 1,
      image: column1,
      date: "2021.05.17",
      time: "23:25",
      title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
      tags: ["#魚料理", "#和食", "#DHA"],
      category: "column",
    },
    {
      id: 2,
      image: column2,
      date: "2021.05.17",
      time: "23:25",
      title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
      tags: ["#魚料理", "#和食", "#DHA"],
      category: "diet",
    },
    {
      id: 3,
      image: column3,
      date: "2021.05.17",
      time: "23:25",
      title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
      tags: ["#魚料理", "#和食", "#DHA"],
      category: "beauty",
    },
    {
      id: 4,
      image: column4,
      date: "2021.05.17",
      time: "23:25",
      title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
      tags: ["#魚料理", "#和食", "#DHA"],
      category: "health",
    },
    {
      id: 5,
      image: column5,
      date: "2021.05.17",
      time: "23:25",
      title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
      tags: ["#魚料理", "#和食", "#DHA"],
      category: "column",
    },
    {
      id: 6,
      image: column6,
      date: "2021.05.17",
      time: "23:25",
      title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
      tags: ["#魚料理", "#和食", "#DHA"],
      category: "diet",
    },
    {
      id: 7,
      image: column7,
      date: "2021.05.17",
      time: "23:25",
      title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
      tags: ["#魚料理", "#和食", "#DHA"],
      category: "beauty",
    },
    {
      id: 8,
      image: column8,
      date: "2021.05.17",
      time: "23:25",
      title: "魚を食べて頭もカラダも元気に！知っておきたい魚を食べるメリ…",
      tags: ["#魚料理", "#和食", "#DHA"],
      category: "health",
    },
  ];

  return (
    <div className=" min-h-screen max-w-7xl m-auto">
      <section className="py-8 sm:py-12 md:py-16">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`group cursor-pointer transform transition-all duration-300  ${
                  activeCategory === category.id ? "opacity-100" : "opacity-90"
                }`}
              >
                <div className="relative bg-[#2E2E2E] h-[140px] sm:h-[160px] md:h-[180px] flex flex-col items-center justify-center text-center p-4 hover:bg-[#3E3E3E] transition-colors">
                  <h3 className="text-[#FFCC21] text-sm sm:text-base md:text-lg font-light mb-2 sm:mb-3 leading-tight">
                    {category.title}
                  </h3>
                  <p className="text-white text-xs sm:text-sm">
                    {category.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group cursor-pointer transform transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative aspect-square overflow-hidden mb-2 sm:mb-3">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500"
                />
                <div className="absolute bottom-0 left-0 bg-[#FFCC21] text-white px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm">
                  {article.date} <span className="ml-2">{article.time}</span>
                </div>
              </div>

              <div className="px-1">
                <h3 className="text-sm sm:text-base text-gray-800 mb-2 line-clamp-2 leading-relaxed">
                  {article.title}
                </h3>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {article.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-[#FF963C] text-[10px] sm:text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 py-8">
          <div className="text-center">
            <button className="bg-gradient-to-r from-[#FFCC21] to-[#FF963C] text-white px-12 sm:px-16 md:px-20 py-3 sm:py-4 rounded text-sm sm:text-base hover:opacity-90 transition-opacity">
              コラムをもっと見る
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ColumnPage;
