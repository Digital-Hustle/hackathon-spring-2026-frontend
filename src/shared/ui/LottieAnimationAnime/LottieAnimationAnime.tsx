import Lottie, { type LottieRefCurrentProps } from "lottie-react";
import { useEffect, useRef } from "react";
import anime from "@/shared/assets/lottie/anime.json";
import { cn } from "@/shared/lib/utils.ts";

type Direction = 1 | -1;

interface AnimeLottieProps {
  className?: string;
  speed?: number;
}

const LottieAnimationAnime = ({ className, speed = 0.5 }: AnimeLottieProps) => {
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  const directionRef = useRef<Direction>(1);

  useEffect(() => {
    const animation = lottieRef.current;
    if (!animation) return;

    directionRef.current = 1;
    animation.setDirection(1);
    animation.setSpeed(speed);
    animation.goToAndPlay(0, true);
  }, [speed]);

  const handleComplete = () => {
    const animation = lottieRef.current;
    if (!animation) return;

    directionRef.current = directionRef.current === 1 ? -1 : 1;
    animation.setDirection(directionRef.current);
    animation.play();
  };

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 flex items-end justify-end",
        className,
      )}
    >
      <div className="h-[74%] w-[74%] max-w-[520px] opacity-85 lg:h-[92%] lg:w-[92%] lg:max-w-[620px]">
        <Lottie
          lottieRef={lottieRef}
          animationData={anime}
          autoplay={false}
          loop={false}
          onComplete={handleComplete}
          className="h-full w-full translate-x-[-10%] translate-y-[-5%] scale-[1.3] lg:translate-x-[0%] lg:translate-y-[3%] lg:scale-[1.08]"
        />
      </div>
    </div>
  );
};

export default LottieAnimationAnime;
