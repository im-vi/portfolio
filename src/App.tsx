import Card from "./components/card"
import Contact from "./components/Contact"

export default function App() {
  return (
    <main className="p-8 text-white w-full h-full">
      <div className="flex justify-center">
        <div className="flex items-center">
          <img src="https://avatars.githubusercontent.com/u/79205177?v=4" alt="av" className="size-32 rounded-full border-black shadow-xl" />
          <div>
            <h1 className="text-4xl font-extrabold m-5">Franciszek Bąkała</h1>
            <p className="max-w-md m-5">Tech • Media • Live Production</p>
          </div>
        </div>
      </div>
      <div className="flex justify-center m-5">
        <div className="w-9/10">
          <h1 className="text-2xl font-extrabold text-left">O mnie</h1>
          <div className="flex m-5">
            <p>Buduję projekty na styku technologii i mediów, skupiając się na nowoczesnych rozwiązaniach internetowych, transmisjach live oraz cyfrowej komunikacji. Tworzę aplikacje webowe, systemy związane z broadcastingiem i platformy medialne, łącząc technologię z funkcjonalnym i estetycznym podejściem do projektowania. Interesuje mnie rozwój nowoczesnych mediów, automatyzacja workflow oraz tworzenie projektów, które wykorzystują internet i technologię do budowania nowych doświadczeń dla odbiorców.</p>
          </div>
        </div>
      </div>
      <div className="flex justify-center m-5">
        <div className="w-9/10">
          <h1 className="text-2xl font-extrabold text-left">Moje projekty</h1>
          <div className="flex m-5 flex-wrap">
            <Card img="/st.png" title="SejmTracker" link="https://sejmtracker.pl" desc="Śledź Sejm na żywo i przejrzyście." />
            <Card img="/avpa-1-white.png" title="AVPA" desc="Nadawca i Producent wideo" link="https://avpa.pl" />
            <Card img="https://media.sejmtracker.pl/LPSP-E1-2025/img/LIGA.PNG" title="LPS Puławy" desc="Liga Podwórkowa Siatkówki Puławy" link="https://lpspulawy.leaguerepublic.com/" />
          </div>
        </div>
      </div>
      <div className="flex justify-center m-5">
        <div className="w-9/10">
          <h1 className="text-2xl font-extrabold text-left">Kontakt</h1>
          <div className="">
            <div>
              <Contact content="fbakala@avpa.pl" icon="envelope-at" redacted />
              <Contact content="@fvbakala" link="https://instagram.com/fvbakala" icon="instagram" />
              <Contact content="@im_vi_" icon="discord" />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}