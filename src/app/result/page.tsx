export default function ResultPage() {
  return (
    <div className="panel mx-auto max-w-2xl space-y-4 p-6 text-center">
      <p className="text-sm uppercase tracking-[0.2em] text-ember">Simulation Result</p>
      <h1 className="text-4xl font-bold">Critical Condition</h1>
      <p className="text-6xl font-black text-ember">47%</p>
      <p className="text-frost/80">Hesitation during blast-wave window increased exposure and reduced shelter quality.</p>
      <div className="grid gap-2 text-left text-sm text-frost/80 md:grid-cols-2">
        <p>Reaction Speed Score: 62</p>
        <p>Panic Management: 49</p>
        <p>Realism Grade: A-</p>
        <p>Most lethal node: Airflow decision</p>
      </div>
    </div>
  );
}
