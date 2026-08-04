export const AuroraBackground = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-background pointer-events-none" aria-hidden="true">
      <div className="aurora-blob aurora-blob-1" />
      <div className="aurora-blob aurora-blob-2" />
      <div className="aurora-blob aurora-blob-3" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
};
