import { useProgress } from "@react-three/drei";
import { useEffect, useState } from "react";

/**
 * Loading percentage shown while the 3D model downloads.
 *
 * IMPORTANT: this is plain HTML placed OUTSIDE the <Canvas>. The old version
 * used drei's <Html> as a Suspense fallback, which crashes with React 19
 * ("Attempted to synchronously unmount a root while React was already
 * rendering" / "removeChild" errors).
 */
export const LoadingOverlay = () => {
  const { progress, active, errors } = useProgress();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!active && progress >= 100) setDone(true);
  }, [active, progress]);

  if (done || errors.length > 0) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#f1f1f1]/20 border-t-[#915eff]" />
      <p className="text-sm font-extrabold text-[#f1f1f1]">
        {progress.toFixed(0)}%
      </p>
    </div>
  );
};

export default LoadingOverlay;
