import { FeedDemo } from "@/components/demos/feed-demo"
import FeedPeople from "@/components/examples/feed/people"
import FeedSystemEvents from "@/components/examples/feed/system-events"
import { Feed } from "@/registry/wlkr/feed"

export default function FeedBoard() {
  return <>
    <div className="sys-board-row"><code>card</code><div><FeedDemo /></div></div>
    <div className="sys-board-row"><code>avatars and unread</code><div><FeedPeople /></div></div>
    <div className="sys-board-row"><code>icons</code><div><FeedSystemEvents /></div></div>
    <div className="sys-board-row"><code>empty</code><div><Feed events={[]} /></div></div>
  </>
}
