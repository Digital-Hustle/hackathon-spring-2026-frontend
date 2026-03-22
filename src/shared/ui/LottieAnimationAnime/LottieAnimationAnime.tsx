import Lottie, { type LottieRefCurrentProps } from "lottie-react";
import { useEffect, useRef } from "react";
import robot from "@/shared/assets/lottie/robot.json";
import { cn } from "@/shared/lib/utils";

type Direction = 1 | -1;

interface AnimeLottieProps {
  className?: string;
  speed?: number;
}

const LottieAnimationAnime = ({ className, speed = 1 }: AnimeLottieProps) => {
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
    <div className={cn("pointer-events-none absolute right-0 bottom-0 z-0", className)}>
      <div className="w-[260px] md:w-[320px] lg:w-[420px] xl:w-[500px]">
        <Lottie
          lottieRef={lottieRef}
          animationData={robot}
          autoplay={false}
          loop={false}
          onComplete={handleComplete}
          className="h-full w-full opacity-85"
        />
      </div>
    </div>
  );
};

export default LottieAnimationAnime;
