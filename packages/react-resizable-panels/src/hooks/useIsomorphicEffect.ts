import { useLayoutEffect as useLayoutEffectBrowser } from "react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffectBrowser : () => {};

export default useIsomorphicLayoutEffect;
