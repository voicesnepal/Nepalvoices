"use client";

import { useEffect, useState } from "react";
import NepaliDate from "bikram-sambat-js";
import { CalendarDays } from 'lucide-react';
import { Clock4 } from 'lucide-react';



// Nepali digits
const toNepaliDigits = (num: number | string) => {
  const nepali = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
  return num.toString().replace(/\d/g, (d) => nepali[parseInt(d)]);
};

const nepaliWeekdays = [
  "आइतवार",
  "सोमवार",
  "मङ्गलवार",
  "बुधवार",
  "बिहिवार",
  "शुक्रवार",
  "शनिवार",
];

const nepaliMonths = [
  "बैशाख",
  "जेठ",
  "असार",
  "श्रावण",
  "भदौ",
  "आश्विन",
  "कार्तिक",
  "मंसिर",
  "पौष",
  "माघ",
  "फाल्गुण",
  "चैत्र",
];

export default function NepaliClock() {
  const [time, setTime] = useState({
    hours: "",
    minutes: "",
    seconds: "",
    weekday: "",
    day: "",
    month: "",
    year: "",
  });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();

      const hours = toNepaliDigits(now.getHours().toString().padStart(2, "0"));
      const minutes = toNepaliDigits(
        now.getMinutes().toString().padStart(2, "0")
      );
      const seconds = toNepaliDigits(
        now.getSeconds().toString().padStart(2, "0")
      );

      const bsDate = new NepaliDate(now);
      const bsDateString = bsDate.toBS(); 
      const [bsYear, bsMonth, bsDay] = bsDateString.split("-").map(Number);
      const weekday = nepaliWeekdays[now.getDay()];
      const day = toNepaliDigits(bsDay);
      const month = nepaliMonths[bsMonth - 1]; 
      const year = toNepaliDigits(bsYear);

      setTime({ hours, minutes, seconds, weekday, day, month, year });
    };

    updateClock(); 
    const interval = setInterval(updateClock, 1000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-right flex items-center gap-2">
      <div className="  text-gray-800 flex gap-2 items-center"><CalendarDays size={18}/>{time.weekday},</div>
      <div className="text-gray-600 flex flex-col md:flex-row md:gap-2">
        <span>
          {time.day} {time.month}, {time.year}
        </span>
        <span className="flex items-center gap-2">
        <Clock4 size={18}/> {time.hours}:{time.minutes}:{time.seconds}
        </span>
      </div>
    </div>
  );
}
