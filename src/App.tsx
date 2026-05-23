import Header from "./components/Header"
import BornYear from "./components/BornYear"
import GuessNumber from "./components/GuessNumber"
import RockPaperScissors from "./components/RockPaperScissors"
import Calculator from "./components/Calculator"
import FootballField from "./components/FootballField"
import MaxOfThree from "./components/MaxOfThree"
import TimeCalc from "./components/TimeCalc"
import TeamSlider from "./components/TeamSlider" 
import Footer from "./components/Footer"
import ScientistPicker from "./components/ScientistPicker"

function App(): void {
  return (
    <>
      <Header/>
      <section className="bg-stone-200 bg-[url(../src/images/bg.svg)] h-full bg-cover">
          <div className="c h-full">
              <div className="bg-white h-full text-center pb-4">
                  <h1 className="font-lg py-6">Популярні, інтерактивні ігри</h1>
                  <BornYear />
                  <GuessNumber/>
                  <RockPaperScissors/>
                  <Calculator/>
                  <FootballField/>
                  <MaxOfThree/>
                  <TimeCalc />
                  <TeamSlider/>
                  <ScientistPicker/>
              </div>
          </div>
      </section>
      <Footer/>
    </>
  )
}

export default App
