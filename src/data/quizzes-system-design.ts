import type { LessonQuiz, QuizQuestion } from '../components/interactive/types';

function choice(id: string, prompt: string, answer: string, choices: [string, string, string][]): QuizQuestion {
	return { id, kind: 'choice', prompt, answer, choices: choices.map(([choiceId, text, why]) => ({ id: choiceId, text, why })) };
}

function q(pageId: string, title: string, questions: QuizQuestion[]): LessonQuiz {
	return { pageId, href: `/${pageId}/`, title, questions };
}

export const quizzesSystemDesign: LessonQuiz[] = [
	q('system-design', 'How to approach any system design', [
		choice('sd-intro-1', 'What should you do before drawing components?', 'a', [
			['a', 'Clarify what the system must do and the limits it must meet', 'Requirements come before the sketch.'],
			['b', 'Pick a database brand', 'The store depends on the job and the scale.'],
			['c', 'Skip estimates if the product is small', 'Rough numbers show which part will hurt first.'],
		]),
		choice('sd-intro-2', 'One million users make 20 requests a day. About how many requests per second is that on average?', 'b', [
			['a', '20', 'That ignores the million users.'],
			['b', 'About 230', '20 million requests divided by 86,400 seconds is about 230.'],
			['c', '20 million', 'That is the daily total, not the per-second rate.'],
		]),
		choice('sd-intro-3', 'What does p99 describe?', 'c', [
			['a', 'The average wait', 'The average can hide a slow tail.'],
			['b', 'The fastest request', 'p99 is about the slow end.'],
			['c', 'The wait that 99% of requests beat', 'p99 is a tail latency.'],
		]),
	]),
	q('system-design/url-shortener', 'URL shortener', [
		choice('sd-url-1', 'Why does a cache help a URL shortener?', 'a', [
			['a', 'Most traffic is repeated reads of popular codes', 'Redirects dominate creates.'],
			['b', 'Caches create the short codes', 'Codes are created by the API and stored.'],
			['c', 'A cache replaces the need for unique codes', 'Uniqueness still belongs in the store.'],
		]),
		choice('sd-url-2', 'What must a create path check?', 'b', [
			['a', 'That the long URL is shorter than the code', 'The code is the short form.'],
			['b', 'That the new code is not already used', 'Two long URLs must not share one code.'],
			['c', 'That the cache is empty', 'The cache can be filled later.'],
		]),
		choice('sd-url-3', 'In the 10x widget, which part is set up to fail first as reads grow?', 'c', [
			['a', 'The browser', 'The browser is not the shared bottleneck.'],
			['b', 'The ID maker', 'Creates are rarer than redirects.'],
			['c', 'The database, if reads miss the cache', 'The database capacity is the lowest of the listed parts.'],
		]),
	]),
	q('system-design/chat', 'Chat app', [
		choice('sd-chat-1', 'Why use a WebSocket for chat?', 'a', [
			['a', 'The server can push a message without waiting to be asked', 'An open connection lets the server speak first.'],
			['b', 'It removes the need to store messages', 'History is still stored.'],
			['c', 'It orders every conversation on one global clock', 'Order is per conversation.'],
		]),
		choice('sd-chat-2', 'Where does message order matter?', 'b', [
			['a', 'Across every conversation in the product', 'Unrelated chats do not need one shared order.'],
			['b', 'Inside one conversation', 'Readers notice order within a chat.'],
			['c', 'Only for offline users', 'Online delivery also needs order.'],
		]),
		choice('sd-chat-3', 'A recipient is offline. What should the system do?', 'c', [
			['a', 'Drop the message', 'The message should be stored.'],
			['b', 'Keep retrying the closed connection forever', 'Store it and let the phone catch up.'],
			['c', 'Store the message so the phone can fetch it later', 'Offline delivery uses history.'],
		]),
	]),
	q('system-design/news-feed', 'Social news feed', [
		choice('sd-feed-1', 'What does fan-out on write do?', 'a', [
			['a', 'It prepares followers’ feeds when a post is published', 'The read can then be cheap.'],
			['b', 'It builds the feed only when the reader opens the app', 'That is fan-out on read.'],
			['c', 'It deletes old posts', 'Fan-out copies a new post outward.'],
		]),
		choice('sd-feed-2', 'Why is a celebrity a special case?', 'b', [
			['a', 'Celebrities cannot post', 'They can.'],
			['b', 'One post can touch millions of feeds', 'Precomputing every follower can overwhelm the write path.'],
			['c', 'Celebrity posts cannot be cached', 'The posts can be cached. The fan-out is the problem.'],
		]),
		choice('sd-feed-3', 'What should a prepared feed store?', 'c', [
			['a', 'A full copy of every post body', 'Ids are enough, and cheaper.'],
			['b', 'Only the author’s name', 'The reader needs the posts.'],
			['c', 'Post ids, with the post text loaded afterwards', 'The feed list points at posts.'],
		]),
	]),
	q('system-design/checkout', 'Checkout and payments', [
		choice('sd-pay-1', 'What is an idempotency key for?', 'a', [
			['a', 'Making a retry return the first result instead of charging again', 'The same key means the same checkout.'],
			['b', 'Encrypting the card number', 'That is a different control.'],
			['c', 'Choosing the delivery date', 'The key is about duplicate requests.'],
		]),
		choice('sd-pay-2', 'Stock was reserved and the charge failed. What should happen?', 'b', [
			['a', 'Leave the reservation forever', 'The item would stay unsellable.'],
			['b', 'Release the reservation', 'The saga undoes the earlier step.'],
			['c', 'Charge a second time immediately', 'A failed charge is not a reason to charge again blindly.'],
		]),
		choice('sd-pay-3', 'Why is “read stock, then update stock” unsafe?', 'c', [
			['a', 'Reads are slower than writes', 'The bug is the gap between the two steps.'],
			['b', 'Stock cannot be stored', 'It can.'],
			['c', 'Two buyers can both see the last item before either write lands', 'The reserve must be one atomic update.'],
		]),
	]),
	q('system-design/ride-hailing', 'Ride-hailing', [
		choice('sd-ride-1', 'What does a geo index avoid?', 'a', [
			['a', 'Scanning every driver in the city for each request', 'Nearby cells are enough for a first search.'],
			['b', 'Storing trip state', 'Trips still need a store.'],
			['c', 'Receiving location updates', 'Drivers still send locations.'],
		]),
		choice('sd-ride-2', 'Which load is largest in the worked example?', 'b', [
			['a', 'Ride requests', 'Requests are fewer than location pings.'],
			['b', 'Driver location updates', 'Frequent pings dominate.'],
			['c', 'Surge price changes', 'Price changes are not the main request volume.'],
		]),
		choice('sd-ride-3', 'Why mark a driver busy during assignment?', 'c', [
			['a', 'To hide the driver from the map forever', 'Busy is temporary.'],
			['b', 'To increase the fare', 'The flag is about assignment.'],
			['c', 'So two riders are not given the same driver', 'Assignment must be exclusive.'],
		]),
	]),
	q('system-design/video-streaming', 'Video streaming', [
		choice('sd-video-1', 'Why transcode in a queue?', 'a', [
			['a', 'The upload can finish before the slow conversion does', 'Transcoding can wait.'],
			['b', 'A queue replaces object storage', 'The files still need storage.'],
			['c', 'Viewers upload the video again to watch it', 'Viewers download.'],
		]),
		choice('sd-video-2', 'What does a CDN do for playback?', 'b', [
			['a', 'It edits the video', 'It serves copies.'],
			['b', 'It serves popular pieces from machines near the viewer', 'Distance and origin load both drop.'],
			['c', 'It stores the only copy of the original', 'The original lives in object storage.'],
		]),
		choice('sd-video-3', 'Which traffic dominates the worked example?', 'c', [
			['a', 'Creator uploads', 'Uploads are fewer and smaller in total than viewing.'],
			['b', 'Title searches', 'Playback bytes dominate.'],
			['c', 'Viewer downloads', 'Many viewers each pull a large video.'],
		]),
	]),
	q('system-design/search-autocomplete', 'Search and autocomplete', [
		choice('sd-search-1', 'What does an inverted index store?', 'a', [
			['a', 'For each word, the documents that contain it', 'That is the lookup a search needs.'],
			['b', 'Only the most recent query', 'The index covers the documents.'],
			['c', 'The CDN copies of videos', 'That is a different system.'],
		]),
		choice('sd-search-2', 'Why is a trie useful while typing?', 'b', [
			['a', 'It ranks full search results', 'Ranking is a later step.'],
			['b', 'It finds completions of a prefix quickly', 'Autocomplete is a prefix lookup.'],
			['c', 'It stores payment keys', 'That belongs to checkout.'],
		]),
		choice('sd-search-3', 'What is a common autocomplete mistake?', 'c', [
			['a', 'Caching popular prefixes', 'That is often a good idea.'],
			['b', 'Limiting the suggestion list', 'A short list is normal.'],
			['c', 'Running a full ranked search on every keystroke', 'Suggestions should be the cheap path.'],
		]),
	]),
	q('system-design/notifications', 'Notifications and job queues', [
		choice('sd-note-1', 'Why put notifications on a queue?', 'a', [
			['a', 'The user request can finish before every message is sent', 'Sending can happen in the background.'],
			['b', 'A queue guarantees the provider never fails', 'Providers still fail. The queue lets you retry.'],
			['c', 'Queues remove the need for rate limits', 'Bursts still need limits.'],
		]),
		choice('sd-note-2', 'What is a dead-letter queue for?', 'b', [
			['a', 'Storing successful sends', 'Success does not need a dead letter.'],
			['b', 'Holding a job that failed too many times', 'It stops a poison message from blocking the line.'],
			['c', 'Increasing the send rate', 'It is a failure path.'],
		]),
		choice('sd-note-3', 'What should happen after a temporary send failure?', 'c', [
			['a', 'Drop the message immediately', 'A temporary failure deserves a retry.'],
			['b', 'Retry forever with no delay', 'Endless tight retries can make the outage worse.'],
			['c', 'Retry later, and stop after a limit', 'Delay and a limit keep the queue healthy.'],
		]),
	]),
	q('system-design/recommendation-engine', 'Recommendation engine', [
		choice('sd-rec-1', 'Why does a recommender score a short candidate list?', 'a', [
			['a', 'Scoring the whole catalogue on every request is too slow', 'The ranker needs a short list to finish in time.'],
			['b', 'The catalogue cannot be stored', 'The catalogue is stored. The limit is scoring time.'],
			['c', 'Candidates replace the need for a ranker', 'Candidates are the first cut. The ranker still scores them.'],
		]),
		choice('sd-rec-2', 'What is a cold start?', 'b', [
			['a', 'A ranker that ran out of memory', 'That is a capacity failure.'],
			['b', 'A new user or item with little history', 'The system needs a fallback when history is missing.'],
			['c', 'A feature that is a few minutes old', 'That is feature freshness.'],
		]),
		choice('sd-rec-3', 'Why is an offline score not enough?', 'c', [
			['a', 'Offline scores cannot be computed', 'They can. They are just not the live page.'],
			['b', 'Live tests replace the need for any offline check', 'Both are useful. They answer different questions.'],
			['c', 'A model can win offline and still lose on the live page', 'Clicks, skips, and the page layout show up online.'],
		]),
	]),
	q('system-design/fraud-detection', 'Real-time fraud detection', [
		choice('sd-fraud-1', 'Why run rules before the model?', 'a', [
			['a', 'A hard limit can stop a payment without waiting for a score', 'Rules are readable and can change quickly.'],
			['b', 'A model cannot return a score', 'The model scores the cases the rules do not already decide.'],
			['c', 'Rules remove the need to log the decision', 'The decision still needs a log and a later label.'],
		]),
		choice('sd-fraud-2', 'What should happen if the live feature lookup times out?', 'b', [
			['a', 'Allow the payment and skip the log', 'A silent allow hides the failure.'],
			['b', 'Fail in a known way, such as sending the payment to review', 'The payment path needs a safe default.'],
			['c', 'Wait with no timeout', 'The customer will not wait without a limit.'],
		]),
		choice('sd-fraud-3', 'Why does a false positive matter?', 'c', [
			['a', 'It means the model found a fraud', 'A false positive blocks a good customer.'],
			['b', 'False positives only affect the training job', 'They affect the customer on the payment path.'],
			['c', 'Blocking a good customer has a real cost, even if fraud loss falls', 'The threshold needs a budget for false alarms.'],
		]),
	]),
	q('system-design/data-pipelines-feature-store', 'Data pipelines and feature store', [
		choice('sd-feat-1', 'What does point-in-time correctness forbid?', 'a', [
			['a', 'Using a feature value that did not exist yet at the label time', 'Training must not see the future.'],
			['b', 'Storing history in the offline store', 'History is what the offline store is for.'],
			['c', 'Reading the latest value when serving', 'Serving wants the latest value. Training wants the value as of the label time.'],
		]),
		choice('sd-feat-2', 'Why keep an online store and an offline store?', 'b', [
			['a', 'The online store is the only place history can live', 'History belongs in the offline store.'],
			['b', 'Serving needs a fast latest value, and training needs history', 'The two reads have different shapes.'],
			['c', 'Two stores remove the need for one feature definition', 'Both stores should follow the same definition.'],
		]),
		choice('sd-feat-3', 'What should a failed data quality check do?', 'c', [
			['a', 'Publish the batch anyway, because the job finished', 'A finished job can still have written bad data.'],
			['b', 'Delete the online store', 'The check should stop the bad publish, not wipe serving.'],
			['c', 'Stop the publish and make the failure visible', 'A half-written or unchecked feature should not train or serve.'],
		]),
	]),
	q('system-design/ml-platform', 'ML platform', [
		choice('sd-ml-1', 'What should a model registry store with each version?', 'a', [
			['a', 'A link to the run and the evaluation that approved it', 'A version without lineage cannot be explained or repeated.'],
			['b', 'A copy of the full training set', 'The training set stays in the data store. The registry keeps metadata and a pointer.'],
			['c', 'Only the live prediction count', 'Prediction counts belong to monitoring.'],
		]),
		choice('sd-ml-2', 'Why keep the previous model version loadable?', 'b', [
			['a', 'The registry cannot store more than one version', 'A registry is meant to keep versions.'],
			['b', 'Rollback can be a traffic change, not a rebuild', 'The previous artifact should already be there.'],
			['c', 'Monitoring only works on the previous version', 'Monitoring should watch the version that is live.'],
		]),
		choice('sd-ml-3', 'What is drift?', 'c', [
			['a', 'A training job that ran out of disk', 'That is a job failure.'],
			['b', 'A registry that lost its metadata', 'That is a platform failure.'],
			['c', 'Live inputs, or the link between inputs and labels, moving away from the training data', 'The model can still answer while the answers get worse.'],
		]),
	]),
];
