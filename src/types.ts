import React from "react";

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  metrics: string;
  techs: string[];
  silo: "Technology" | "Digital Marketing";
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}
