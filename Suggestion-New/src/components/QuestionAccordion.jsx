function QuestionAccordion({ question, defaultOpen }) {
  const { title, prompt, answer } = question
  const theory = answer?.theory ?? []
  const code = answer?.code ?? []
  const shortPrompt = prompt.split('\n')[0]

  return (
    <details className="qa" open={defaultOpen}>
      <summary className="qa-summary">
        <span className="qa-number">{title}</span>
        <span className="qa-title">{shortPrompt}</span>
        <span className="qa-toggle" aria-hidden="true"></span>
      </summary>
      <div className="qa-body">
        <div className="prompt-block">{prompt}</div>

        {theory.length > 0 ? (
          <section className="answer-block">
            <h3>Theory</h3>
            <ul>
              {theory.map((item, index) => (
                <li key={`${title}-theory-${index}`}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}

        {code.length > 0 ? (
          <section className="answer-block">
            <h3>Code</h3>
            <div className="code-list">
              {code.map((block, index) => (
                <div className="code-block" key={`${title}-code-${index}`}>
                  {block.title ? (
                    <p className="code-title">{block.title}</p>
                  ) : null}
                  <pre>
                    <code className={`language-${block.language || 'text'}`}>
                      {block.content}
                    </code>
                  </pre>
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </details>
  )
}

export default QuestionAccordion
