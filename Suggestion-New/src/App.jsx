import './App.css'
import questions from './data/questions.json'
import QuestionAccordion from './components/QuestionAccordion.jsx'

function App() {
  return (
    <div className="app">
      <header className="hero">
        <p className="eyebrow">Web Development with Node and Express</p>
        <h1>Semester Exam Q&amp;A</h1>
        <p className="subhead">
          Simple, to-the-point answers with theory and code blocks for quick
          revision.
        </p>
        <div className="meta">
          <span>{questions.length} questions</span>
          <span>Updated May 10, 2026</span>
        </div>
      </header>

      <main className="content">
        {questions.map((question, index) => (
          <QuestionAccordion
            key={question.id}
            question={question}
            defaultOpen={index === 0}
          />
        ))}
      </main>

      <footer className="footer">
        <p>Built for revision. Please verify details with your class notes.</p>
      </footer>
    </div>
  )
}

export default App
