export default function HeaderBox({ title, subtext, user }: { title: string; subtext: string; user?: string }) {
  return (
    <header className="flex flex-col gap-1">
      <h1 className="text-2xl lg:text-3xl font-semibold text-gray-900">
        {title}
        {user && <span className="text-bankGradient">&nbsp;{user}</span>}
      </h1>
      <p className="text-sm lg:text-base text-gray-600">{subtext}</p>
    </header>
  );
}
