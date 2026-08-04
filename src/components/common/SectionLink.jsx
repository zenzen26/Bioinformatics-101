export default function SectionLink({ to, children }) {
  return (
    <a
      href={`#${to}`}
      className="text-teal-700 underline decoration-teal-300 underline-offset-2 hover:text-teal-800"
    >
      {children}
    </a>
  );
}
