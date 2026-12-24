'use client'

import { useRouter } from "next/navigation";
import { FaAngleLeft } from "react-icons/fa6"; // или "react-icons/fa"

const BackButton = () => {
  const router = useRouter();

  const handleBack = () => {

    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/projects");
    }
  };

  return (
    <div className="hidden lg:block absolute left-4 top-4 z-10">
      <button
        type="button"
        onClick={handleBack}
        aria-label="Назад"
        className="p-xs flex items-center justify-center text-foreground hover:text-accent transition-colors cursor-pointer border border-border rounded-full"
      >
        <FaAngleLeft className="w-8 h-8 xl:w-10 xl:h-10" />
      </button>
    </div>
  );
};

export default BackButton
