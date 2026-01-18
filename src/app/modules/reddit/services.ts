import { HttpClient } from "@effect/platform";
import { Effect, Schema } from "effect";

// Define schemas for type safety
const RedditPostData = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  permalink: Schema.String,
  author: Schema.String,
  created_utc: Schema.Number,
  stickied: Schema.Boolean,
  num_comments: Schema.Number,
});

const RedditChild = Schema.Struct({
  data: RedditPostData,
});

const RedditResponse = Schema.Struct({
  data: Schema.Struct({
    children: Schema.Array(RedditChild),
  }),
});

export const fetchRedditPosts = Effect.gen(function* () {
  const httpClient = yield* HttpClient.HttpClient;

  const response = yield* httpClient.get(
    "https://www.reddit.com/r/AIEval.json",
    {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; QuestionFinder/1.0)",
      },
    },
  );
  const data = yield* response.json;
  const validated = yield* Schema.decodeUnknown(RedditResponse)(data);

  const posts = validated.data.children.map((child) => ({
    id: child.data.id,
    title: child.data.title,
    href: `https://www.reddit.com/${child.data.permalink}`,
    author: {
      name: child.data.author,
      href: `https://www.reddit.com/user/${child.data.author}`,
    },
    date: child.data.created_utc.toString(),
    dateTime: new Date(child.data.created_utc * 1000).toISOString(),
    status: child.data.stickied ? "sticky" : "active",
    totalComments: child.data.num_comments,
    commenters: [],
  }));

  return posts;
});
