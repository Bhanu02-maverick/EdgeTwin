export default function Loader({ label = 'Loading', fullScreen = false }) {
  return (
    <div className={fullScreen ? 'grid min-h-screen place-items-center bg-industrial-950' : 'grid min-h-52 place-items-center'}>
      <div className="text-center">
        <div className="mx-auto h-11 w-11 animate-spin rounded-full border-2 border-blue-200/20 border-t-primary" />
        <p className="mt-4 text-sm text-slate-300">{label}</p>
      </div>
    </div>
  );
}
