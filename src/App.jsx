import Barplot from "./Barplot";



/* -------------------------------------------------------
   DATA: the composition of the first cohort, by country 
------------------------------------------------------- */
export const studentData = [
  { country: "United States", students: 68, region: "Americas" },
  { country: "France", students: 21, region: "Europe" },
  { country: "United Kingdom", students: 21, region: "Europe" },
  { country: "Germany", students: 20, region: "Europe" },
  { country: "Switzerland", students: 13, region: "Europe" },
  { country: "Spain", students: 10, region: "Europe" },
  { country: "Netherlands", students: 9, region: "Europe" },
  { country: "India", students: 9, region: "Asia" },
  { country: "Singapore", students: 8, region: "Asia" },
  { country: "Ireland", students: 8, region: "Europe" },
  { country: "Sweden", students: 7, region: "Europe" },
  { country: "Australia", students: 7, region: "Oceania" },
  { country: "Canada", students: 6, region: "Americas" },
  { country: "Finland", students: 5, region: "Europe" },
  { country: "Mexico", students: 4, region: "Americas" },
  { country: "Brazil", students: 4, region: "Americas" },
  { country: "Saudi Arabia", students: 3, region: "Asia" },
  { country: "Romania", students: 3, region: "Europe" },
  { country: "Philippines", students: 3, region: "Asia" },
  { country: "New Zealand", students: 3, region: "Oceania" },
];

function App() {
  return (
    <main className="page-shell">
      <header className="chart-header">
        <h1 className="chart-title">First Cohort by Country</h1>
        <p className="chart-subtitle">
          Number of students enrolled in the previous D3JS Love course across 20 countries, grouped by continent.
        </p>
      </header>

      <Barplot data={studentData} />
    </main>
  );
}

export default App;