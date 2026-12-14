import {
  siDocker,
  siGit,
  siKeras,
  siMysql,
  siNumpy,
  siPandas,
  siPytest,
  siSelenium,
  siSqlalchemy,
  siTensorflow,
  type SimpleIcon,
} from "simple-icons";

// Brands missing from Simple Icons (AWS, Power BI) are shown as text chips instead.
type Item = { name: string; icon?: SimpleIcon };

const ITEMS: Item[] = [
  { name: "AWS S3" },
  { name: "AWS EC2" },
  { name: "AWS Lambda" },
  { name: "AWS IAM" },
  { name: "Docker", icon: siDocker },
  { name: "Git", icon: siGit },
  { name: "Pandas", icon: siPandas },
  { name: "NumPy", icon: siNumpy },
  { name: "SQLAlchemy", icon: siSqlalchemy },
  { name: "PyTest", icon: siPytest },
  { name: "Selenium", icon: siSelenium },
  { name: "MySQL", icon: siMysql },
  { name: "TensorFlow", icon: siTensorflow },
  { name: "Keras", icon: siKeras },
];

function Chip({ item }: { item: Item }) {
  return (
    <li className="flex shrink-0 items-center gap-2 rounded-xl border border-line bg-card-2 px-3.5 py-2 text-[14px] font-medium text-fg">
      {item.icon ? (
        <svg viewBox="0 0 24 24" className="size-4 fill-current text-muted" aria-hidden>
          <path d={item.icon.path} />
        </svg>
      ) : (
        <span className="grid size-4 place-items-center rounded bg-muted/20 font-mono text-[8px] font-semibold text-muted" aria-hidden>
          aws
        </span>
      )}
      {item.name}
    </li>
  );
}

export function ToolingStrip() {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-card py-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 px-5 sm:px-6">
        <h3 className="text-[19px] font-semibold tracking-tight">Also in the toolbox</h3>
        <p className="text-[13.5px] text-muted">Cloud, testing, scraping and ML</p>
      </div>
      <div className="group relative [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="flex w-max motion-safe:animate-[marquee_40s_linear_infinite] group-hover:[animation-play-state:paused]">
          <ul className="flex gap-2 pr-2">
            {ITEMS.map((i) => (
              <Chip key={i.name} item={i} />
            ))}
          </ul>
          <ul className="flex gap-2 pr-2" aria-hidden>
            {ITEMS.map((i) => (
              <Chip key={i.name} item={i} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
