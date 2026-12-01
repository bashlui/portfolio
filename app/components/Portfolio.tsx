import AiPractice from "./AiPractice"
import Experience from "./Experience"
import ExpandingFooter from "./ExpandingFooter"
import OffTheClock from "./OffTheClock"
import SiteHeader from "./SiteHeader"
import SmoothAnchorScroll from "./SmoothAnchorScroll"
import Tools from "./Tools"
import Wordmark from "./Wordmark"
import Work from "./Work"
import Image from "next/image"

export default function Portfolio() {
  return (
    <>
      <SmoothAnchorScroll />
      <a className="skip" href="#work">
        Skip to work
      </a>

      <SiteHeader />

      <main className="page" id="top">
        <section className="hero" aria-labelledby="intro-title">
          <Wordmark />
          <div className="hero-introduction">
            <div>
              <h1 id="intro-title">I’m a software engineer who builds with AI.</h1>
              <p>
                Computer Science student at Tecnológico de Monterrey. I use coding
                agents to move faster through real codebases, and I put models
                inside apps when they help the person using them. Off the screen,
                I DJ.
              </p>
            </div>
            <figure className="hero-portrait">
              <Image src="/photos/portrait.jpg" alt="Portrait of Antonio Bolaina, smiling" width={1050} height={1081} sizes="(max-width: 700px) 100vw, 380px" priority />
              <figcaption>Monterrey, México</figcaption>
            </figure>
          </div>
        </section>

        <AiPractice />
        <Work />
        <Experience />
        <Tools />
        <OffTheClock />
      </main>

      <ExpandingFooter />
    </>
  )
}
