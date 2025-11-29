export default function TextBlock({ data }: { data: { content: string } }) {
  return (
    <div className=" py-10 text-center text-lg  max-w-7xl mx-auto px-4 relative">
      {data.content}
    </div>
  );
}
