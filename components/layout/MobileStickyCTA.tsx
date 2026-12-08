import BookingButton from "@/components/buttons/BookingButton";
import CallButton from "@/components/buttons/CallButton";

export default function MobileStickyCTA() {
  // Equal, shrinkable columns keep the complete labels inside narrow phones.
  const buttonClass = "h-auto min-h-12 min-w-0 w-full gap-1.5 whitespace-normal px-2 py-2 text-center text-xs leading-4 [&>svg]:shrink-0";
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-vet-deepTeal/10 bg-vet-cream/95 backdrop-blur lg:hidden">
      <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-2 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] pt-3">
        <CallButton className={buttonClass} />
        <BookingButton compact className={buttonClass} />
      </div>
    </div>
  );
}
