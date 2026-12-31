const categories = ['All', 'Starters', 'Mains', 'Drinks'];

type Props = {
  selected: string;
  onSelect: (category: string) => void;
};

export default function MenuSidebar({ selected, onSelect }: Props) {
  return (
    <aside className="flex flex-col gap-3">
      <ul className="flex flex-col gap-3">
        {categories.map((category) => (
          <li key={category}>
            <button
              type="button"
              aria-pressed={selected === category}
              onClick={() => onSelect(category)}
              className={`w-full rounded-xl border p-4 text-left ${
                selected === category ? 'bg-orange-700 text-white' : ''
              }`}
            >
              {category}
            </button>
          </li>
        ))}
      </ul>
      <div className="rounded-xl border p-4">AI assistant</div>
    </aside>
  );
}
