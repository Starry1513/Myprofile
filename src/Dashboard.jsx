import { useEffect } from "react";

const Dashboard = ({score, setScore}) => {
  useEffect(() => {
    if (score === null) return;
    if (score <= 0) {
      setScore(-1);
      alert("Congratulations!");
      fetch("https://cgi.cse.unsw.edu.au/~cs6080/raw/data/info.json", { method: "GET" })
        .then(r => r.json())
        .then(js => {
          const initialScore = parseInt(js.score, 10);
          setScore(initialScore);
        })
        .catch(err => {
          console.error("Failed to fetch initial score", err);
          setScore(0);
        });
    }
  }, [score, setScore]);

  return <div className="flex flex-1 overflow-auto flex-col justify-center items-center">
    <div className="flex flex-row justify-center items-center">
      <div className="flex flex-col items-center gap-[2rem]">
        <div className="font-[3em] text-[white]">Choose your option from the navbar.</div>
        <div className="font-[3em] text-[white] flex flex-row text-center">
          Games you need to win: {score} 
        </div>
        <div
          className="bg-[#f00]"
          onClick={() => {
            const res = fetch("https://cgi.cse.unsw.edu.au/~cs6080/raw/data/info.json", {method: "GET"});
            res.then((r) => {
              r.json().then((js => {
                setScore(parseInt(js.score));
              }))
            })
          }}
        >(Reset)</div>
      </div>
    </div>
  </div>;
};
export default Dashboard;
