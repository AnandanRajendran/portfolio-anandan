// Case study content. Every fact comes from the TradeFlow repo at the commit below (README, code, walkthrough).
const commit = "8b9723397919d50c1d455ca60580e56fe11884b2";
export const repo = "https://github.com/AnandanRajendran/tradeflow";
const source = (file: string, lines: string) => `${repo}/blob/${commit}/${file}#${lines}`;

export const stages = [
  {
    title: "Running normally",
    stored: "100",
    lag: "0",
    text: "The first 100 trades reach PostgreSQL. Nothing is waiting in Kafka.",
  },
  {
    title: "Consumer stopped",
    stored: "100",
    lag: "900",
    text: "900 more trades arrive with nothing reading them. Kafka holds them, and the dashboard shows a warning.",
  },
  {
    title: "Consumer restarted",
    stored: "1,000",
    lag: "0",
    text: "It picks up from its last saved position and clears the backlog.",
  },
  {
    title: "Everything replayed",
    stored: "1,000",
    lag: "0",
    text: "A new consumer group reads all 1,000 records again. The trade count and the candles don't change.",
  },
];

export const pipeline = [
  { name: "Coinbase", role: "Sends live trades over a WebSocket" },
  { name: "Producer", role: "Checks each trade is valid" },
  { name: "SQLite outbox", role: "Holds trades until Kafka confirms them", saved: true },
  { name: "Kafka", role: "Keeps the trade log", saved: true },
  { name: "Consumer", role: "Writes trades one at a time" },
  { name: "PostgreSQL", role: "Stores one row per trade", saved: true },
  { name: "API and dashboard", role: "Shows candles, volume and lag" },
];

export const decisions = [
  {
    title: "Save to disk before Kafka",
    text: "If Kafka goes down, trades that only exist in memory are gone. So the producer writes each one to a small SQLite file first, and deletes it only when Kafka confirms delivery.",
    file: "coinbase_feed.py",
    href: source("coinbase_feed.py", "L119-L124"),
    code: `def delivered(error, record, pending_id=row_id):
    if error is None:
        with self.database:
            self.database.execute(
                "DELETE FROM pending_trades WHERE id = ?", (pending_id,)
            )`,
  },
  {
    title: "Write first, then mark as read",
    text: "The consumer saves the trade to the database before it tells Kafka the record is done. If it crashes in between, it reads that record again. Work gets repeated, never skipped.",
    file: "trade_consumer.py",
    href: source("trade_consumer.py", "L38-L50"),
    code: `with transaction:
    database.execute(INSERT_POSTGRES_TRADE, ...)

consumer.commit(message=record, asynchronous=False)`,
  },
  {
    title: "Let the primary key block duplicates",
    text: "Repeating work is only safe if repeats do nothing. The product and trade ID form the primary key, so inserting the same trade twice leaves one row.",
    file: "trade_consumer.py",
    href: source("trade_consumer.py", "L10-L13"),
    code: `INSERT INTO trades (product_id, trade_id, price, size, traded_at)
VALUES (?, ?, ?, ?, ?)
ON CONFLICT (product_id, trade_id) DO NOTHING`,
  },
];

export const results = [
  { value: "6.80 s", label: "to catch up on 900 waiting records" },
  { value: "7.41 s", label: "to replay all 1,000 records" },
  { value: "28", label: "automated tests in the repo" },
];

export const limits = [
  { title: "No backfill", text: "Trades missed while Coinbase is disconnected stay missing. The dashboard records the gap." },
  { title: "One Kafka broker", text: "It runs with a single copy of the data, so losing that disk loses the log." },
  { title: "One trade per commit", text: "That keeps recovery simple but limits speed. Writing in batches is the obvious next step." },
];
