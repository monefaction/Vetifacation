/** Keep the footer below the viewport while streamed page content resolves. */
export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading page" className="mx-auto min-h-screen max-w-content px-4 py-16 md:px-6">
      <div aria-hidden="true">
        <div className="h-3 w-28 rounded-full bg-vet-aqua/30" />
        <div className="mt-5 h-12 max-w-xl rounded-lg bg-vet-sage" />
        <div className="mt-4 h-5 max-w-2xl rounded bg-vet-sky" />
      </div>
    </div>
  );
}
