'use client';
type Props = {
  query: string;
  setQuery: (value: string) => void;
};
export default function SearchHero({ query, setQuery }: Props) {
  return (
    <section className="bg-orange-700 px-5 py-10 text-white">
      <h1 className="text-4xl font-bold">What are you eating today?</h1>
      <input
        type="text"
        placeholder="Search Resturants"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="mt-4 w-full max-w-xl rounded-full bg-white px-5 py-3 text-black"
      />
      <div className="flex  w-full max-w-xl  justify-between py-3">
        <p>You typed: {query}</p>
        {query && (
          <button type="button" onClick={() => setQuery('')}>
            Clear
          </button>
        )}
      </div>
    </section>
  );
}
