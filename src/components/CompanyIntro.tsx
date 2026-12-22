
import Link from "next/link";

export default function CompanyIntro() {
  return (
    <section className="bg-[#EEEDEB] text-[#111111]">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-8 px-6 py-16 lg:flex-row lg:items-start lg:justify-between lg:gap-16 md:px-10 md:py-[88px]">
        {/* Left: a big heading */}
        <div className="flex flex-col gap-5 lg:flex-1">
        
          <h1 className="text-5xl font-bold leading-[0.95] tracking-tight md:text-[80px]">
            Welcome to Wagnsson.
          </h1>
        </div>

        {/* Right: text, name and buttons */}
        <div className="flex flex-col gap-6 lg:max-w-[520px] lg:pt-9">
          <p className="text-lg leading-relaxed text-[#55534F] md:text-xl">
            Welcome to Wagnsson Sports & Entertainment! We are a management agency for athletes and entertainers. 
            On this website, you can learn about our operations, meet the team behind them, and explore our news archive featuring our clients.
            <br />
            <br />
            Our services are categorized into several areas: alpine skiing, basketball, football, handball and entertainment.
            If you have any questions, please feel free to get in touch with us.
          </p>
          <p className="font-semibold">
            Martin Klette <span className="font-normal text-[#55534F]">– owner and agent</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/team"
              className="rounded-full bg-[#1D4ED8] px-6 py-3 font-semibold text-white hover:opacity-90"
            >
              Meet our team
            </Link>
            <Link
              href="/history"
              className="rounded-full border-2 border-[#111111] px-6 py-3 font-semibold hover:bg-[#111111] hover:text-[#EEEDEB]"
            >
              Our history
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}