/**
 * Pictures of one fictional customer, Tandem Street Cycles, used across the
 * page: its website (hero) and its dashboard (Web Services). Drawn in HTML
 * and SVG and sized in container units, so they stay sharp and scale as a
 * single image. Always captioned as made up: the site shows no fake clients.
 */

function Bicycle({ className }) {
  const spokes = (cx) =>
    Array.from({ length: 9 }, (_, i) => {
      const a = (i * Math.PI) / 9;
      const x = Math.cos(a) * 60;
      const y = Math.sin(a) * 60;
      return <line key={i} x1={cx - x} y1={150 - y} x2={cx + x} y2={150 + y} />;
    });

  return (
    <svg viewBox="0 0 384 222" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g stroke="#14303d" strokeOpacity="0.35" strokeWidth="1">
        {spokes(72)}
        {spokes(306)}
      </g>
      <g stroke="#14303d" strokeWidth="6">
        <circle cx="72" cy="150" r="63" />
        <circle cx="306" cy="150" r="63" />
      </g>
      <path d="M72 150 165 154 136 66 72 150M165 154 271 72 138 72" stroke="#ee1c25" strokeWidth="8" />
      <path d="M264 48 278 92Q284 126 306 150" stroke="#ee1c25" strokeWidth="8" />
      <path d="M136 66 128 42M108 40Q128 34 150 41M264 48 260 34 284 30Q304 32 300 50 296 62 282 58" stroke="#14303d" strokeWidth="7" />
      <circle cx="165" cy="154" r="17" stroke="#14303d" strokeWidth="5" fill="#cfe0e8" />
      <path d="M165 154 180 184M172 185h17" stroke="#14303d" strokeWidth="5" />
      <path d="M72 141 165 137M72 159 165 171" stroke="#14303d" strokeWidth="2" />
    </svg>
  );
}

function WindowBar({ children }) {
  return (
    <div className="flex items-center gap-[0.8cqw] border-b border-[#14303d]/10 bg-white px-[1.8cqw] py-[1.2cqw]">
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-[1cqw] rounded-full bg-[#14303d]/15" />
      ))}
      <span className="ml-[1.2cqw] text-[1.5cqw] text-[#14303d]/60">{children}</span>
    </div>
  );
}

export function ShopWebsite({ className }) {
  return (
    <div
      role="img"
      aria-label="Sample website for a made-up bike shop, shown on a desktop screen and a phone"
      className={className}
    >
      <div aria-hidden="true" className="@container relative">
        <div className="overflow-hidden rounded-[1.2cqw] bg-[#cfe0e8] text-[#14303d]">
          <WindowBar>tandemstreet.example</WindowBar>
          <div className="px-[4cqw] pt-[2.6cqw]">
            <div className="flex items-center justify-between text-[1.7cqw]">
              <span className="text-[2cqw] font-bold">Tandem Street Cycles</span>
              <span className="flex gap-[2.6cqw]">
                <span>Bikes</span>
                <span>Repairs</span>
                <span>Visit us</span>
              </span>
            </div>
            <div className="relative h-[43cqw]">
              <div className="relative z-10 pt-[4.5cqw]">
                <p className="ts-h2 max-w-[11ch] text-[6.4cqw]">Back on the road by Friday.</p>
                <span className="mt-[2.6cqw] inline-block rounded-[0.6cqw] bg-[#14303d] px-[2.2cqw] py-[1.2cqw] text-[1.7cqw] font-medium text-white">
                  Book a repair
                </span>
              </div>
              <Bicycle className="absolute right-[17cqw] bottom-[2.5cqw] w-[45cqw]" />
            </div>
          </div>
        </div>

        {/* the same shop on a phone */}
        <div className="absolute right-[-1.5cqw] bottom-[-5cqw] w-[21cqw] overflow-hidden rounded-[2.6cqw] border-[0.7cqw] border-[#0b0b0c] bg-white text-[#14303d]">
          <div className="bg-[#cfe0e8] px-[1.6cqw] pt-[2.4cqw] pb-[1cqw]">
            <p className="ts-h3 text-[2.2cqw]">Book a repair</p>
            <Bicycle className="mt-[1cqw] w-full" />
          </div>
          <div className="px-[1.6cqw] py-[1.6cqw] text-[1.45cqw]">
            <p className="font-medium">Thursday</p>
            <div className="mt-[1cqw] grid grid-cols-2 gap-[0.8cqw] text-center">
              {["9:00", "10:30", "1:00", "3:30"].map((t) => (
                <span
                  key={t}
                  className={`rounded-[0.6cqw] py-[0.8cqw] ${t === "10:30" ? "bg-[#14303d] text-white" : "bg-[#eef3f6]"}`}
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="mt-[1.4cqw] rounded-[0.6cqw] bg-signal py-[1cqw] text-center font-medium text-white">
              Confirm
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const JOBS = [
  { time: "9:00", name: "Full service", who: "Priya", via: "Website" },
  { time: "10:30", name: "Rear brake check", who: "Dana", via: "Phone agent" },
  { time: "1:00", name: "New tires, fitted", who: "Marcus", via: "WhatsApp" },
  { time: "3:30", name: "Gear tune", who: "Elena", via: "Website" },
];

export function ShopDashboard({ className }) {
  return (
    <div
      role="img"
      aria-label="Sample dashboard for the made-up bike shop, listing Thursday's bookings and where each one came from"
      className={className}
    >
      <div aria-hidden="true" className="@container rounded-[10px] bg-[#cfe0e8] p-[5%] text-[#14303d]">
        <div className="@container overflow-hidden rounded-[8px] bg-white">
          <WindowBar>Tandem Street Cycles</WindowBar>
          <div className="grid grid-cols-[21cqw_1fr]">
            <div className="space-y-[2.4cqw] border-r border-[#14303d]/10 px-[2.6cqw] py-[3.4cqw] text-[max(1.9cqw,8px)] text-[#14303d]/65">
              <p className="font-semibold text-[#14303d]">Bookings</p>
              <p>Visitors</p>
              <p>Pages</p>
              <p>Calls</p>
              <p>Reports</p>
            </div>
            <div className="px-[3.4cqw] pt-[3cqw] pb-[3.6cqw]">
              <div className="flex items-baseline justify-between">
                <p className="ts-h3 text-[3.6cqw]">Thursday</p>
                <p className="text-[max(1.8cqw,8px)] text-[#14303d]/65">4 bookings</p>
              </div>
              <ul className="mt-[2cqw]">
                {JOBS.map((job) => (
                  <li
                    key={job.time}
                    className="grid grid-cols-[10cqw_1fr_auto] items-center border-t border-[#14303d]/10 py-[2cqw] text-[max(2cqw,8.5px)]"
                  >
                    <span className="tabular-nums text-[#14303d]/65">{job.time}</span>
                    <span>
                      <span className="block font-semibold">{job.name}</span>
                      <span className="block text-[#14303d]/65">{job.who}</span>
                    </span>
                    <span
                      className={`rounded-full px-[1.6cqw] py-[0.6cqw] text-[max(1.7cqw,7.5px)] ${job.via === "Phone agent" ? "bg-signal text-white" : "bg-[#eef3f6]"}`}
                    >
                      {job.via}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
