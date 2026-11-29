// News filter. Pure: the news list is passed in.

// News: 'all' or one topic.
export function newsByTopic(items, topic) {
  return items.filter((n) => topic === 'all' || n.topic === topic);
}

// Topic filters worth showing: 'All', plus each topic that has news. A topic
// with nothing in it (Canada and Standards updates now live on Standards &
// law) stays hidden until news for it is published.
export function filtersWithNews(filters, items) {
  return filters.filter((f) => f.id === 'all' || items.some((n) => n.topic === f.id));
}
