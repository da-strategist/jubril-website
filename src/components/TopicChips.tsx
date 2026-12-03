import Link from "next/link";
import { topics, topicSlug } from "@/lib/insights";

export function TopicChips({ active }: { active?: string }) {
  return (
    <ul className="flex flex-wrap gap-2">
      <li>
        <Link
          href="/insights"
          aria-current={!active ? "page" : undefined}
          className={`inline-block rounded-full px-3.5 py-1.5 text-[13px] ring-1 ${
            !active ? "bg-gray-900 text-white ring-gray-900" : "bg-white text-gray-700 ring-gray-200 hover:ring-gray-300"
          }`}
        >
          All
        </Link>
      </li>
      {topics.map((t) => {
        const on = active === t;
        return (
          <li key={t}>
            <Link
              href={`/insights/topic/${topicSlug(t)}`}
              aria-current={on ? "page" : undefined}
              className={`inline-block rounded-full px-3.5 py-1.5 text-[13px] ring-1 ${
                on ? "bg-gray-900 text-white ring-gray-900" : "bg-white text-gray-700 ring-gray-200 hover:ring-gray-300"
              }`}
            >
              {t}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
