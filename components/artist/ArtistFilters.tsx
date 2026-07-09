export default function ArtistFilters() {
  return (
    <div className="mb-10 rounded-2xl bg-white p-6 shadow-md">
      <div className="grid gap-4 md:grid-cols-3">
        <input
          type="text"
          placeholder="Search artist..."
          className="rounded-xl border p-3"
        />

        <select className="rounded-xl border p-3">
          <option>All Categories</option>
          <option>Singer</option>
          <option>Dancer</option>
          <option>Musician</option>
          <option>Photographer</option>
        </select>

        <select className="rounded-xl border p-3">
          <option>All Cities</option>
          <option>Mumbai</option>
          <option>Delhi</option>
          <option>Bengaluru</option>
          <option>Pune</option>
        </select>
      </div>
    </div>
  );
}