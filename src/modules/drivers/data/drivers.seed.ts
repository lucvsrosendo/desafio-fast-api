import type { Driver } from "../entities/driver.js";

export const driverSeed: Driver[] = [
  {
    id: "1",
    fullName: "Max Verstappen",
    code: "VER",
    nationality: "Netherlands",
    team: "Red Bull Racing",
    championships: 4
  },
  {
    id: "2",
    fullName: "Lewis Hamilton",
    code: "HAM",
    nationality: "United Kingdom",
    team: "Ferrari",
    championships: 7
  },
  {
    id: "3",
    fullName: "Charles Leclerc",
    code: "LEC",
    nationality: "Monaco",
    team: "Ferrari",
    championships: 0
  }
];
