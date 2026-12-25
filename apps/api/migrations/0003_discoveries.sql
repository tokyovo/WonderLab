-- card_json is a DiscoveryCard and item_json the whole Discovery. item_json is
-- last, so reading the cards never loads the texts.
CREATE TABLE discoveries (
  slug TEXT PRIMARY KEY,
  sort_order INTEGER NOT NULL,
  version TEXT NOT NULL,
  card_json TEXT NOT NULL,
  item_json TEXT NOT NULL
);

-- One row that changes whenever the list does, so a phone that already has the
-- list costs one row to answer instead of one for every Discovery.
CREATE TABLE discovery_list (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  tag TEXT NOT NULL
);
