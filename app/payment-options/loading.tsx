/** Reserve at least the viewport while this route streams so the footer never flashes above the content. */
export default function PaymentOptionsLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading payment options"
      className="mx-auto min-h-screen max-w-content px-4 py-8 md:px-6"
    >
      <div
        aria-hidden="true"
        className="min-h-[520px] rounded-[30px] border border-vet-deepTeal/10 bg-vet-warmCream p-8 md:p-12"
      >
        <div className="h-3 w-48 rounded bg-vet-aqua/20" />
        <div className="mt-8 h-24 max-w-lg rounded bg-vet-sage/60" />
        <div className="mt-6 h-20 max-w-xl rounded bg-vet-sage/30" />
        <div className="mt-8 h-14 w-48 rounded-full bg-vet-orange/20" />
      </div>
    </div>
  );
}
