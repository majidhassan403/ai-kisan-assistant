import DiseaseDetection from "./components/DiseaseDetection";

function App() {
    return (
        <div className="app">
            <header>
                <h1>AI Kisan Assistant</h1>
                <p>Smart Farming Through Artificial Intelligence</p>
            </header>

            <main>
                <section className="hero">
                    <h2>Protect Your Crops with AI</h2>
                    <p>
                        Upload a plant leaf image and let AI identify
                        possible diseases.
                    </p>
                </section>

                <DiseaseDetection />
            </main>

            <footer>
                <p>AI Kisan Assistant © 2026</p>
                <small>
                    AI predictions are informational and should be
                    verified with an agricultural expert.
                </small>
            </footer>
        </div>
    );
}

export default App;