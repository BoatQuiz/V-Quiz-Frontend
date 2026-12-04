"use client";
import { useRouter } from "next/navigation";
import { PrimaryButton } from "@/app/components/ui/buttons/PrimaryButton";
import { SecondaryButton } from "@/app/components/ui/buttons/SecondaryButton";
import Link from "next/link";
import { useQuiz } from "@/app/context/quizContext";

export default function HomePage() {
  const router = useRouter();
  const { resetQuiz, username } = useQuiz();

  const handleStart = () => {
    resetQuiz();                 // alltid ett nytt quiz
    router.push("/quiz");
  };

  return (
    <main className="p-3 min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-Page-background">
      <h1 className="text-4xl font-bold">V-Quiz</h1>
      <p className="text-lg text-gray-600">
        Frågesport för vetting och säkerhet inom sjöfart.
      </p>

      <div className="w-full max-w-sm flex flex-col gap-2.5">
        <PrimaryButton onClick={handleStart}>Start game</PrimaryButton>
        {username && (
          <>
            <SecondaryButton className="h-11" onClick={() => router.push("/user")}>
              Choose questions
            </SecondaryButton>
            <SecondaryButton className="h-11" onClick={() => router.push("/progress")}>
              My progress
            </SecondaryButton>
          </>
        )}
      </div>

      {!username && (
        <Link href="/login" className="text-sm text-gray-500 hover:underline">
          Logga in
        </Link>
      )}
    </main>
  );
}