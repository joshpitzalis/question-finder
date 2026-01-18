import { ChatBubbleLeftIcon, CheckCircleIcon } from '@heroicons/react/24/outline'


export default async function Home() {

  const response = await fetch('https://www.reddit.com/r/AIEval.json')
  const data = await response.json()
  const posts = data.data.children.map(child =>
    ({
      id: child.data.id,
      title: child.data.title,
      href: `https://www.reddit.com/${child.data.permalink}`,
      author: { name: child.data.author, href: `https://www.reddit.com/user/${child.data.author}` },
      date: child.data.created_utc.toString(),
      dateTime: new Date(child.data.created_utc * 1000).toISOString(),
      status: child.data.stickied ? 'sticky' : 'active',
      totalComments: child.data.num_comments,
      commenters:[]
    }))


  return (
    <ul role="list" className="divide-y divide-gray-100">
      {posts.map((discussion) => (
        <li
          key={discussion.id}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-5 sm:flex-nowrap"
        >
          <div>
            <p className="text-sm/6 font-semibold text-gray-900">
              <a href={discussion.href} className="hover:underline">
                {discussion.title}
              </a>
            </p>
            <div className="mt-1 flex items-center gap-x-2 text-xs/5 text-gray-500">
              <p>
                <a href={discussion.author.href} className="hover:underline">
                  {discussion.author.name}
                </a>
              </p>
              <svg viewBox="0 0 2 2" className="size-0.5 fill-current">
                <circle r={1} cx={1} cy={1} />
              </svg>
              <p>
                <time dateTime={discussion.dateTime}>{discussion.date}</time>
              </p>
            </div>
          </div>
          <dl className="flex w-full flex-none justify-between gap-x-8 sm:w-auto">
            <div className="flex -space-x-0.5">
              <dt className="sr-only">Commenters</dt>
              {discussion.commenters.map((commenter) => (
                <dd key={commenter.id}>
                  <img
                    alt={commenter.name}
                    src={commenter.imageUrl}
                    className="size-6 rounded-full bg-gray-50 outline outline-2 outline-white"
                  />
                </dd>
              ))}
            </div>
            <div className="flex w-16 gap-x-2.5">
              <dt>
                <span className="sr-only">Total comments</span>
                {discussion.status === 'resolved' ? (
                  <CheckCircleIcon aria-hidden="true" className="size-6 text-gray-400" />
                ) : (
                  <ChatBubbleLeftIcon aria-hidden="true" className="size-6 text-gray-400" />
                )}
              </dt>
              <dd className="text-sm/6 text-gray-900">{discussion.totalComments}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  )
}
