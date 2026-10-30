import React from "react";

export interface HeroProps {
  title: string;
  subtitle: string;
  buttonText: string;
}

export const Hero = ({ title, subtitle, buttonText }: HeroProps) => {
  return (
    <section className="flex flex-col items-center text-center p-16 bg-slate-900 text-white rounded-2xl my-6 mx-4 shadow-lg">
      <h1 className="text-4xl font-extrabold mb-4">{title}</h1>
      <p className="text-lg text-slate-300 mb-8 max-w-xl">{subtitle}</p>
      <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-semibold transition">
        {buttonText}
      </button>
    </section>
  );
};