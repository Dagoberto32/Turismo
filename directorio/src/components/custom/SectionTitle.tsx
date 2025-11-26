// src/components/SectionTitle.tsx
type Props = { title: string; description?: string };
export default function SectionTitle({ title, description }: Props) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold">{title}</h2>
      {description && <p className="mt-1 text-gray-600">{description}</p>}
    </div>
  );
}

