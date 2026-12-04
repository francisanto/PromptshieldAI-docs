import MetricCard from "../components/dashboard/metric-card"

export default function Home() {
    return (
        <div className="mx-auto max-w-4xl">
            <section className="border-b border-border pb-8">
                <p className="mb-3 font-mono text-xs font-medium tracking-wider text-primary uppercase">
                    Engineering Documentation
                </p>

                <h1 className="font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
                    Engineering overview
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                    Explore the architecture, machine learning models,
                    security mechanisms, datasets and evaluation
                    results behind PromptShield AI.
                </p>
            </section>

            <section className="py-8">
                <h2 className="mb-4 font-serif text-xl font-medium text-foreground">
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

            <section className="border-t border-border pt-8">
                <h2 className="mb-3 font-serif text-xl font-medium text-foreground">
                    About PromptShield AI
                </h2>

                <p className="max-w-3xl leading-relaxed text-muted">
                    PromptShield AI is an intelligent prompt
                    analysis platform designed to improve LLM
                    security, evaluate prompt complexity,
                    recommend suitable AI models and optimize
                    prompts before execution.
                </p>
            </section>

        </div>
    )

}
