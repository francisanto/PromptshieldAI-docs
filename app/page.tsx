import MetricCard from "../components/dashboard/metric-card"

export default function Home() {
    return (
        <div className="mx-auto max-w-7xl px-8 py-10">


            <section className="mb-10">
                <p className="mb-3 text-xs font-medium tracking-widest text-[#c27b58]">
                    ENGINEERING DOCUMENTATION
                </p>

                <h1 className="font-serif text-4xl tracking-tight">
                    Engineering overview
                </h1>

                <p className="mt-4 max-w-2xl leading-relaxed text-stone-500">
                    Explore the architecture, machine learning models,
                    security mechanisms, datasets and evaluation
                    results behind PromptShield AI.
                </p>
            </section>

            <section>
                <h2 className="mb-4 text-lg font-medium">
                    Model performance
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                    <MetricCard
                        title="Prompt Injection"
                        value="93.79%"
                        description="Detection accuracy"
                    />

                    <MetricCard
                        title="Task Classifier"
                        value="83.33%"
                        description="V4 evaluation accuracy"
                    />

                    <MetricCard
                        title="Prompt Complexity"
                        value="90.00%"
                        description="Classification accuracy"
                    />

                    <MetricCard
                        title="Application Risk"
                        value="83.24%"
                        description="Reported F1 score"
                    />

                </div>
            </section>

            <section className="mt-10">
                <h2 className="mb-4 text-lg font-medium">
                    About PromptShield AI
                </h2>

                <div className="rounded-xl border border-[#e4e1da] bg-white p-6">
                    <p className="leading-relaxed text-stone-600">
                        PromptShield AI is an intelligent prompt
                        analysis platform designed to improve LLM
                        security, evaluate prompt complexity,
                        recommend suitable AI models and optimize
                        prompts before execution.
                    </p>
                </div>
            </section>

        </div>
    )

}
