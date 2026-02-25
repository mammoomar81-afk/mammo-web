import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-blue-900 to-teal-800 font-sans dark:bg-gradient-to-r dark:from-gray-800 dark:to-gray-900">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center py-24 px-10 bg-white dark:bg-gray-900 rounded-lg shadow-lg">
        <Image
          className="dark:invert mb-6"
          src="/next.svg"
          alt="Next.js logo"
          width={120}
          height={40}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500 leading-tight">
            Starte deine Reise mit Next.js!
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-lg">
            Mach den ersten Schritt, um deine App zu entwickeln. Entdecke die besten{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-semibold text-teal-500 hover:underline"
            >
              Templates
            </a>{" "}
            oder lerne mehr im{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-semibold text-teal-500 hover:underline"
            >
              Next.js Lernbereich
            </a>
            .
          </p>
        </div>
        <div className="flex flex-col gap-6 sm:flex-row sm:gap-10">
          <a
            className="flex items-center justify-center gap-3 px-8 py-3 rounded-full bg-teal-500 text-white font-semibold text-lg transition duration-300 ease-in-out transform hover:scale-105 hover:bg-teal-600"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={20}
              height={20}
            />
            Deploy Now
          </a>
          <a
            className="flex items-center justify-center gap-3 px-8 py-3 rounded-full border border-teal-500 text-teal-500 font-semibold text-lg transition duration-300 ease-in-out transform hover:scale-105 hover:bg-teal-500 hover:text-white"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
