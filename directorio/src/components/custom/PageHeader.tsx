// src/components/PageHeader.tsx
type Props = { title: string; subtitle?: string };
export default function PageHeader({ title, subtitle }: Props) {
  return (
    <header className="mb-8 border-b border-gray-200 pb-6">
      <h1 className="text-4xl font-bold tracking-tight text-gray-900">{title}</h1>
      {subtitle && <p className="mt-3 text-lg text-gray-600 font-medium">{subtitle}</p>}
    </header>
  );
}