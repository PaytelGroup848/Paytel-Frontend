import Plans from "../../plans/Plan";

export default function Wordpress_Page() {
  return (
    <div className="bg-white font-sans antialiased selection:bg-indigo-100 selection:text-indigo-900">
      <main className="relative z-10">
        <Plans />
      </main>
    </div>
  );
}
