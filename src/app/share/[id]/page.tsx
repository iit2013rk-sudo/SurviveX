export default function ShareResultPage({ params }: { params: { id: string } }) {
  return (
    <div className="panel space-y-4 p-6 text-center">
      <h1 className="text-3xl font-bold">Challenge Link: {params.id}</h1>
      <p className="text-frost/80">Black Sky Protocol · Outcome: Survived with injuries · Survival 58% · Can you do better?</p>
    </div>
  );
}
