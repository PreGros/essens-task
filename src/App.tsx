import { PerfumeAdvisor } from './components/PerfumeAdvisor'
import productsData from './data/products.json'
import questionsData from './data/questions.json'
import type { Product, Question } from './types'

const products = productsData as Product[]
const questions = questionsData as Question[]

function App() {
  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-12 sm:py-20">
      <PerfumeAdvisor products={products} questions={questions} />
    </main>
  )
}

export default App