
export interface User {
  id: number,
  firstName: string,
  lastName: string,
  email: string,
  jobTitle: string,
  company: string,
  salary: number,
  status: number,
}

export enum EmploymentStatus {
  'unemployed',
  'consultant',
  'employee',
  'retired'
}

export const Users: User[] = [
  { 
    id: 1,
    firstName: "Gill",
    lastName: "Kalker",
    email: "gkalker0@51.la",
    jobTitle: "Senior Quality Engineer",
    company: "Reichert, Macejkovic and McClure",
    salary: 130293,
    status: 1,
  },
  {
    id: 2,
    firstName: "Bale",
    lastName: "Grandham",
    email: "bgrandham1@creativecommons.org",
    jobTitle: "Staff Accountant IV",
    company: "Hackett-Moore",
    salary: 99939,
    status: 2,
  },
  {
    id: 3,
    firstName: "Elva",
    lastName: "Greenslade",
    email: "egreenslade2@nymag.com",
    jobTitle: "Nurse",
    company: "Morissette-Corkery",
    salary: 98430,
    status: 3,
  },
  {
    id: 4,
    firstName: "Frieda",
    lastName: "Roy",
    email: "froy3@columbia.edu",
    jobTitle: "Clinical Specialist",
    company: "Runte and Sons",
    salary: 74900,
    status: 4,
  },
  {
    id: 5,
    firstName: "Carlo",
    lastName: "Hastelow",
    email: "chastelow4@goo.ne.jp",
    jobTitle: "Junior Cost Accountant",
    company: "Fahey, Heathcote and Harvey",
    salary: 67497,
    status: 0,
  },
]
