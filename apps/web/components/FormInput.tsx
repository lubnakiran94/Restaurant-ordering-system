type Props = React.ComponentProps<'input'> & { label: string };

export default function FormInput({ label, ...rest }: Props) {
  return (
    <label className="flex flex-col gap-1">
      {label}
      <input {...rest} className="rounded-xl border px-4 py-3" />
    </label>
  );
}
