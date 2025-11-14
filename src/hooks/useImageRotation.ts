import { useEffect, useRef, useState, useCallback } from "react";

interface UseImageRotationOptions {
  framesCount: number;
  sensitivity?: number;
  autoplayInterval?: number;
}

export const useImageRotation = ({
  framesCount,
  sensitivity = 6,
  autoplayInterval = 240
}: UseImageRotationOptions) => {
  const [frame, setFrame] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const frameRef = useRef(frame);
  frameRef.current = frame;

  const pointerDownRef = useRef(false);
  const lastXRef = useRef(0);
  const playingTimeoutRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const pendingFrameRef = useRef<number | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const preloadedRef = useRef(false);

  const getSrc = (i: number) => `/rotation/${i}.jpg`;

  useEffect(() => {
    if (preloadedRef.current || framesCount < 1) return;

    imagesRef.current = new Array(framesCount);
    let firstLoaded = false;

    for (let i = 1; i <= framesCount; i++) {
      const img = new Image();
      img.src = getSrc(i);

      const handleLoad = () => {
        if (!firstLoaded) {
          firstLoaded = true;
          setLoaded(true);
        }
      };

      img.onload = handleLoad;
      img.onerror = handleLoad;

      imagesRef.current[i - 1] = img;
    }

    preloadedRef.current = true;
  }, [framesCount]);

  const clampFrame = (n: number): number => {
    return ((((n - 1) % framesCount) + framesCount) % framesCount) + 1;
  };

  const setFrameSafe = (n: number) => {
    const nf = clampFrame(Math.round(n));
    setFrame(nf);
  };

  const scheduleFrame = (newFrame: number) => {
    pendingFrameRef.current = newFrame;
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(() => {
        if (pendingFrameRef.current != null) {
          setFrameSafe(pendingFrameRef.current);
        }
        pendingFrameRef.current = null;
        rafRef.current = null;
      });
    }
  };

  useEffect(() => {
    const container = document.body;

    const getClientX = (e: PointerEvent | TouchEvent): number =>
      "clientX" in e ? e.clientX : e.touches[0]?.clientX ?? 0;

    const onPointerDown = (e: PointerEvent | TouchEvent) => {
      pointerDownRef.current = true;
      lastXRef.current = getClientX(e);
      if (isPlaying) setIsPlaying(false);
      (e.target as HTMLElement)?.setPointerCapture?.(
        (e as PointerEvent).pointerId
      );
    };

    const onPointerMove = (e: PointerEvent | TouchEvent) => {
      if (!pointerDownRef.current) return;
      const clientX = getClientX(e);
      const dx = clientX - lastXRef.current;
      if (Math.abs(dx) >= sensitivity) {
        const deltaFrames = Math.floor(dx / sensitivity);
        lastXRef.current = clientX;
        scheduleFrame(frameRef.current + deltaFrames);
      }
    };

    const onPointerUp = (e?: PointerEvent | TouchEvent) => {
      pointerDownRef.current = false;
      (e?.target as HTMLElement)?.releasePointerCapture?.(
        (e as PointerEvent)?.pointerId
      );
    };

    container.addEventListener("pointerdown", onPointerDown as EventListener, {
      passive: true
    });
    window.addEventListener("pointermove", onPointerMove as EventListener, {
      passive: true
    });
    window.addEventListener("pointerup", onPointerUp as EventListener, {
      passive: true
    });

    container.addEventListener("touchstart", onPointerDown as EventListener, {
      passive: true
    });
    window.addEventListener("touchmove", onPointerMove as EventListener, {
      passive: true
    });
    window.addEventListener("touchend", onPointerUp as EventListener, {
      passive: true
    });

    return () => {
      container.removeEventListener(
        "pointerdown",
        onPointerDown as EventListener
      );
      window.removeEventListener("pointermove", onPointerMove as EventListener);
      window.removeEventListener("pointerup", onPointerUp as EventListener);

      container.removeEventListener(
        "touchstart",
        onPointerDown as EventListener
      );
      window.removeEventListener("touchmove", onPointerMove as EventListener);
      window.removeEventListener("touchend", onPointerUp as EventListener);
    };
  }, [sensitivity, isPlaying]);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const step = (horizontal ? e.deltaX : e.deltaY) > 0 ? 1 : -1;
      scheduleFrame(frameRef.current + step);
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  const playStep = useCallback(() => {
    setFrame((f) => clampFrame(f + 1));
    playingTimeoutRef.current = window.setTimeout(
      playStep,
      autoplayInterval
    ) as any;
  }, [autoplayInterval, framesCount]);

  const togglePlay = useCallback(
    (on?: boolean) => {
      const shouldPlay = on ?? !isPlaying;
      setIsPlaying(shouldPlay);

      if (shouldPlay) {
        if (playingTimeoutRef.current) clearTimeout(playingTimeoutRef.current);
        playStep();
      } else {
        if (playingTimeoutRef.current) clearTimeout(playingTimeoutRef.current);
      }
    },
    [isPlaying, playStep]
  );

  useEffect(() => {
    return () => {
      if (playingTimeoutRef.current) clearTimeout(playingTimeoutRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const currentImgSrc = imagesRef.current[frame - 1]?.src || getSrc(frame);

  return {
    frame,
    isPlaying,
    loaded,
    currentImgSrc,
    togglePlay,
    setFrame: setFrameSafe
  };
};
