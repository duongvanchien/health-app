import { Link } from "react-router-dom";

import BodyRecordImg from "../../assets/images/MyRecommend-1.jpg";
import ExerciseImg from "../../assets/images/MyRecommend-2.jpg";
import DiaryImg from "../../assets/images/MyRecommend-3.jpg";
import BodyRecordChart from "./components/BodyRecordChart";

const RecordPage = () => {
  const exercises = [
    {
      id: 1,
      name: "家事全般（立位・軽い）",
      calories: "26kcal",
      duration: "10 min",
    },
    {
      id: 2,
      name: "家事全般（立位・軽い）",
      calories: "26kcal",
      duration: "10 min",
    },
    {
      id: 3,
      name: "家事全般（立位・軽い）",
      calories: "26kcal",
      duration: "10 min",
    },
    {
      id: 4,
      name: "家事全般（立位・軽い）",
      calories: "26kcal",
      duration: "10 min",
    },
    {
      id: 5,
      name: "家事全般（立位・軽い）",
      calories: "26kcal",
      duration: "10 min",
    },
    {
      id: 6,
      name: "家事全般（立位・軽い）",
      calories: "26kcal",
      duration: "10 min",
    },
    {
      id: 7,
      name: "家事全般（立位・軽い）",
      calories: "26kcal",
      duration: "10 min",
    },
    {
      id: 8,
      name: "家事全般（立位・軽い）",
      calories: "26kcal",
      duration: "10 min",
    },
  ];

  const diaryEntries = [
    {
      id: 1,
      date: "2021.05.21",
      time: "23:25",
      content:
        "私の日記の記録が一部表示されます私の日記の記録が一部表示されますテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…",
    },
    {
      id: 2,
      date: "2021.05.21",
      time: "23:25",
      content:
        "私の日記の記録が一部表示されます私の日記の記録が一部表示されますテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…",
    },
    {
      id: 3,
      date: "2021.05.21",
      time: "23:25",
      content:
        "私の日記の記録が一部表示されます私の日記の記録が一部表示されますテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…",
    },
    {
      id: 4,
      date: "2021.05.21",
      time: "23:25",
      content:
        "私の日記の記録が一部表示されます私の日記の記録が一部表示されますテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…",
    },
    {
      id: 5,
      date: "2021.05.21",
      time: "23:25",
      content:
        "私の日記の記録が一部表示されます私の日記の記録が一部表示されますテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…",
    },
    {
      id: 6,
      date: "2021.05.21",
      time: "23:25",
      content:
        "私の日記の記録が一部表示されます私の日記の記録が一部表示されますテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…",
    },
    {
      id: 7,
      date: "2021.05.21",
      time: "23:25",
      content:
        "私の日記の記録が一部表示されます私の日記の記録が一部表示されますテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…",
    },
    {
      id: 8,
      date: "2021.05.21",
      time: "23:25",
      content:
        "私の日記の記録が一部表示されます私の日記の記録が一部表示されますテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト…",
    },
  ];

  return (
    <div className="min-h-screen space-y-5 max-w-7xl m-auto">
      <section className="py-6 sm:py-8 md:py-12 ">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            <Link
              to="/body-record"
              className="group cursor-pointer transform transition-all duration-500"
            >
              <div className="relative h-[200px] sm:h-[240px] md:h-[280px] rounded-sm overflow-hidden">
                <img
                  src={BodyRecordImg}
                  alt="Body Record"
                  className="w-full h-full object-cover transition-all duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-br from-[#FFCC21] to-[#FF963C] opacity-0 group-hover:opacity-90 transition-opacity duration-500"></div>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-light mb-3 sm:mb-4">
                    BODY RECORD
                  </h3>
                  <div className="bg-[#FF963C] px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm">
                    自分のカラダの記録
                  </div>
                </div>
              </div>
            </Link>

            <Link
              to="/my-exercise"
              className="group cursor-pointer transform transition-all duration-500"
            >
              <div className="relative h-[200px] sm:h-[240px] md:h-[280px] rounded-sm overflow-hidden">
                <img
                  src={ExerciseImg}
                  alt="My Exercise"
                  className="w-full h-full object-cover transition-all duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-br from-[#FFCC21] to-[#FF963C] opacity-0 group-hover:opacity-90 transition-opacity duration-500"></div>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-light mb-3 sm:mb-4">
                    MY EXERCISE
                  </h3>
                  <div className="bg-[#FF963C] px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm">
                    自分の運動の記録
                  </div>
                </div>
              </div>
            </Link>

            <Link
              to="/my-diary"
              className="group cursor-pointer transform transition-all duration-500 sm:col-span-2 lg:col-span-1"
            >
              <div className="relative h-[200px] sm:h-[240px] md:h-[280px] rounded-sm overflow-hidden">
                <img
                  src={DiaryImg}
                  alt="My Diary"
                  className="w-full h-full object-cover transition-all duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-br from-[#FFCC21] to-[#FF963C] opacity-0 group-hover:opacity-90 transition-opacity duration-500"></div>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-light mb-3 sm:mb-4">
                    MY DIARY
                  </h3>
                  <div className="bg-[#FF963C] px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm">
                    自分の日記
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#414141] py-6 sm:py-8">
        <div className="container mx-auto">
          <div className="bg-[#414141] rounded-sm overflow-hidden">
            <BodyRecordChart />
          </div>
        </div>
      </section>

      <section className="bg-[#414141] py-6 sm:py-8">
        <div className="container mx-auto px-4">
          <div className="mb-4 sm:mb-6">
            <div className="flex items-center text-white text-sm sm:text-base mb-2">
              <span className="font-light mr-4">MY EXERCISE</span>
              <span className="text-xl">2021.05.21</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
            {exercises.map((exercise) => (
              <div
                key={exercise.id}
                className="bg-[#414141] border-t border-[#777] py-2 sm:py-3"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start flex-1">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white mt-1.5 sm:mt-2 mr-2 sm:mr-3 flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-white text-xs sm:text-sm mb-1">
                        {exercise.name}
                      </p>
                      <p className="text-[#FFCC21] text-xs">
                        {exercise.calories}
                      </p>
                    </div>
                  </div>
                  <div className="text-[#FFCC21] text-base sm:text-lg ml-4">
                    {exercise.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto py-8 sm:py-12">
        <h2 className="text-xl sm:text-2xl font-light mb-6 sm:mb-8">
          MY DIARY
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {diaryEntries.map((entry) => (
            <div
              key={entry.id}
              className="border border-[#E0E0E0] p-4 hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            >
              <div className="mb-3">
                <p className="text-sm sm:text-base font-light mb-1">
                  {entry.date}
                </p>
                <p className="text-sm sm:text-base">{entry.time}</p>
              </div>
              <p className="text-xs leading-relaxed text-gray-700 line-clamp-6">
                {entry.content}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-8 sm:mt-12">
          <button className="bg-gradient-to-r from-[#FFCC21] to-[#FF963C] text-white px-12 sm:px-16 md:px-20 py-3 rounded text-sm sm:text-base hover:opacity-90 transition-opacity">
            自分の日記をもっと見る
          </button>
        </div>
      </section>
    </div>
  );
};

export default RecordPage;
