export default function LoadFailed() {
  return (
    <div role="alert" className="mx-auto my-16 max-w-md rounded-3xl border-2 border-slate-200 bg-white p-8 text-center">
      <p className="text-xl font-black text-slate-800">The lessons did not load.</p>
      <p className="mt-2 font-bold text-slate-600">Check your internet, then try again.</p>
      <button type="button" onClick={() => window.location.reload()} className="mt-5 min-h-[48px] rounded-2xl bg-blue-600 px-8 py-3 font-black text-white">
        Try again
      </button>
    </div>
  );
}
