export default function DynamicSection({ data }: { data: { title: string; content: string ,sectionPosition:string} }) {
  console.log('dttaaa::',data)
  return (
    <section className="py-16 text-center max-w-7xl mx-auto px-4 relative">
      <h1 className="text-4xl font-bold text-gray-500">{data.title}</h1>
      <div
        className=""
        dangerouslySetInnerHTML={{ __html: data.content }}
      />
    </section>
  );
}
