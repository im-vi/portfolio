export default function Card({img, title, link, desc}: { img: string, title: string, link?: string, desc: string }) {
    return <div className="mx-auto flex max-w-sm items-center gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
      <img className="h-10" src={img} alt="SejmTracker logo" />
      <div className="text-left">
        {title === "" ? (
            <div className="text-xl font-medium text-black dark:text-white">{title}</div>
        ) : (
            <a className="text-xl font-medium text-black dark:text-white" href={link} target="_blank">{title}</a>
        )}
        <p className="text-gray-500 dark:text-gray-400">{desc}</p>
      </div>
    </div>
}