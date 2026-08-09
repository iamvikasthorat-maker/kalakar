export default function UploadPerformancePage() {
  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-bold text-slate-900">
            Upload Performance
          </h1>

          <p className="mt-2 text-slate-500">
            Upload your best performance video to showcase your talent.
          </p>

          <form className="mt-8 space-y-6">
            <div>
              <label className="mb-2 block font-medium">
                Performance Title
              </label>

              <input
                type="text"
                placeholder="e.g. Live Wedding Performance"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-violet-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Description
              </label>

              <textarea
                rows={5}
                placeholder="Tell customers about this performance..."
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-violet-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Category
              </label>

              <select className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-violet-600">
                <option>Singer</option>
                <option>Dancer</option>
                <option>Musician</option>
                <option>Magician</option>
                <option>Actor</option>
                <option>Photographer</option>
                <option>Painter</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Performance Video
              </label>

              <div className="rounded-2xl border-2 border-dashed border-slate-300 p-10 text-center text-slate-500">
                Video uploader will be connected in the next step.
              </div>
            </div>

            <button
              type="submit"
              className="rounded-xl bg-violet-700 px-8 py-3 font-semibold text-white transition hover:bg-violet-800"
            >
              Publish Performance
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}