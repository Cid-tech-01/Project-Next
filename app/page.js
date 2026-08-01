// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex flex-col flex-1 items-center justify-center min-h-screen font-sans bg-gradient-to-r from-blue-500 to-green-500 dark:from-black dark:to-gray-800">
//       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
//         <Image
//           src="/car1.webp"
//           alt="Car illustration"
//           width={300}
//           height={100}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-bold leading-10 tracking-tight text-blue-900 dark:text-emerald-400">
//             To get started, edit the page.js file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-800 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-green-900 dark:text-blue-600"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-green-900 dark:text-blue-600"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }

async function getNews() {
  try {
    const res = await fetch("http://10.241.8.1:3005/news", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch news");
    }

    return await res.json();
  } catch (error) {
    return {
      error: "Could not load news. Start the backend with npm run server.",
      articles: [],
    };
  }
}

export default async function Home() {
  const news = await getNews();

  return (
    <main className="mx-auto w-full max-w-3xl p-6">
      <h1 className="mb-4 text-3xl font-bold">Latest News</h1>

      {news.error && <p className="mb-4 text-red-700">{news.error}</p>}

      <div className="space-y-4">
        {news.articles.map((article) => (
          <article key={article.id} className="rounded border p-4">
            <p className="text-sm font-semibold text-blue-600">
              {article.category}
            </p>
            <h2 className="text-xl font-bold">{article.title}</h2>
            <p className="mt-2 text-gray-700">{article.summary}</p>
          </article>
        ))}
      </div>
    </main>
  );
}