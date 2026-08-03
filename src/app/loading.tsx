export default function Loading() {
  return (
    <div className="bg-background grid min-h-screen place-items-center">
      <div
        className="border-primary size-8 animate-spin rounded-full border-2 border-t-transparent"
        role="status"
      >
        <span className="sr-only">Loading IdentityOS</span>
      </div>
    </div>
  );
}
