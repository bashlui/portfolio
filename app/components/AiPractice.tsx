const practices = [
  {
    title: "AI in how I build",
    summary: "Claude Code, Codex and Cursor are part of my daily work. They speed up the search; the result still has to build, pass review and make sense.",
    proof: [
      { project: "Trayecto", detail: "Used Claude Code to speed up triage of 2,800+ compile errors while moving a platform from .NET Core 3.1 to .NET 10 and Angular 18 to 21, back to a clean production build." },
    ],
  },
  {
    title: "AI in what I build",
    summary: "I also build models into mobile apps, aiming to keep them close to the person who depends on the answer.",
    proof: [
      { project: "Brew", detail: "With my team: Core ML classifies coffee plant images, Foundation Models turns the result into a diagnosis, and an MLX model translates between Spanish and Tsotsil." },
      { project: "Opsight", detail: "Built with a team at HackMTY 2025: computer vision checks airline catering carts, and a person makes the call when the model is unsure." },
      { project: "Hey Banco Datathon", detail: "My team built a mobile app with a locally running AI model to assist customers with different financial profiles." },
    ],
  },
]

export default function AiPractice() {
  return (
    <section className="section" id="ai" aria-labelledby="ai-title">
      <h2 className="section-title" id="ai-title">How I use AI</h2>
      <div className="ai-columns">
        {practices.map((practice) => (
          <article key={practice.title}>
            <h3>{practice.title}</h3>
            <p className="ai-summary">{practice.summary}</p>
            <dl>
              {practice.proof.map((item) => (
                <div key={item.project}>
                  <dt>{item.project}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  )
}
