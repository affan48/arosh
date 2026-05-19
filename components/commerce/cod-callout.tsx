export function CODCallout() {
  return (
    <div
      className="rounded border border-lime bg-lime/10 p-3 text-sm"
      role="note"
    >
      <span className="font-medium text-ink">COD Available</span>
      <span className="text-ink/70">
        {" "}
        — Cash on Delivery orders require confirmation before dispatch.
        Our team will contact you within 24 hours.
      </span>
    </div>
  )
}
