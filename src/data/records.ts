import { type Row } from "../lib/agg";

export const schools = ["计算机学院", "金融学院", "管理学院", "设计学院"];
export const years = [2021, 2022, 2023, 2024];

/** Synthetic program-year records (4 schools × 4 years). */
export const rows: Row[] = [
  { year: 2021, school: "计算机学院", applicants: 5200, admitted: 620, employmentRate: 0.95, avgSalary: 28, papers: 88, funding: 2400 },
  { year: 2022, school: "计算机学院", applicants: 6100, admitted: 680, employmentRate: 0.96, avgSalary: 31, papers: 102, funding: 2900 },
  { year: 2023, school: "计算机学院", applicants: 7400, admitted: 720, employmentRate: 0.97, avgSalary: 34, papers: 121, funding: 3500 },
  { year: 2024, school: "计算机学院", applicants: 8300, admitted: 760, employmentRate: 0.97, avgSalary: 37, papers: 134, funding: 4100 },

  { year: 2021, school: "金融学院", applicants: 4800, admitted: 540, employmentRate: 0.93, avgSalary: 26, papers: 52, funding: 1200 },
  { year: 2022, school: "金融学院", applicants: 5000, admitted: 560, employmentRate: 0.92, avgSalary: 27, papers: 58, funding: 1350 },
  { year: 2023, school: "金融学院", applicants: 5300, admitted: 580, employmentRate: 0.91, avgSalary: 28, papers: 61, funding: 1500 },
  { year: 2024, school: "金融学院", applicants: 5200, admitted: 590, employmentRate: 0.90, avgSalary: 29, papers: 64, funding: 1620 },

  { year: 2021, school: "管理学院", applicants: 3600, admitted: 500, employmentRate: 0.90, avgSalary: 22, papers: 40, funding: 800 },
  { year: 2022, school: "管理学院", applicants: 3900, admitted: 520, employmentRate: 0.91, avgSalary: 23, papers: 44, funding: 900 },
  { year: 2023, school: "管理学院", applicants: 4200, admitted: 540, employmentRate: 0.90, avgSalary: 24, papers: 47, funding: 980 },
  { year: 2024, school: "管理学院", applicants: 4500, admitted: 560, employmentRate: 0.89, avgSalary: 25, papers: 50, funding: 1050 },

  { year: 2021, school: "设计学院", applicants: 2100, admitted: 300, employmentRate: 0.88, avgSalary: 19, papers: 22, funding: 420 },
  { year: 2022, school: "设计学院", applicants: 2300, admitted: 320, employmentRate: 0.87, avgSalary: 20, papers: 25, funding: 480 },
  { year: 2023, school: "设计学院", applicants: 2500, admitted: 340, employmentRate: 0.88, avgSalary: 21, papers: 27, funding: 520 },
  { year: 2024, school: "设计学院", applicants: 2700, admitted: 350, employmentRate: 0.86, avgSalary: 22, papers: 29, funding: 560 },
];
