import Image from "next/image"
import Halftone from "./Halftone"

export default function OffTheClock() {
  return (
    <section className="section" id="life" aria-labelledby="life-title">
      <h2 className="section-title" id="life-title">Off the clock</h2>

      <div className="life-block">
        <div className="life-copy life-dj-copy">
          <h3>I DJ</h3>
          <p>Mixing is where I practice listening closely, trying things live and recovering fast when a transition goes wrong.</p>
          <Halftone className="life-halftone" />
        </div>
        <div className="life-dj">
          <Image src="/photos/dj-mixing.jpg" alt="Antonio mixing on a DJ controller, with headphones on the table beside it" width={1050} height={1400} sizes="(max-width: 700px) 50vw, 380px" />
          <Image src="/photos/dj-focus.jpg" alt="Antonio leaning over the DJ controller, adjusting the pads and mixer" width={953} height={1400} sizes="(max-width: 700px) 50vw, 380px" />
        </div>
      </div>

      <div className="life-block">
        <div className="life-copy">
          <h3>I like building with people</h3>
          <p>I love teamwork and meeting new people. The best parts of a project are usually the conversations: asking questions, comparing ideas and figuring it out together.</p>
        </div>
        <Image className="life-team" src="/photos/team.jpg" alt="A group of people smiling together outdoors, several holding yellow tickets" width={2000} height={1333} sizes="(max-width: 700px) 100vw, 780px" />
      </div>

      <div className="life-block">
        <div className="life-copy">
          <h3>Community and competitions</h3>
        </div>
        <ul className="life-list">
          <li>Computer Science Generation ’27 leader at Tec de Monterrey.</li>
          <li>Recognized as “Networking Master” at a Computer Science Student Society (SEITC) event.</li>
          <li>Won the campus round of Bloomberg BPuzzled with my team, earning a place in the global final in New York City.</li>
          <li>Joined the staff of the Capital One Challenge through SEITC, helping run the event and support participants.</li>
        </ul>
      </div>
    </section>
  )
}
