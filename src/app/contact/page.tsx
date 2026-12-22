import ContactForm from "@/components/ContactForm";
import Map from "@/components/Map";

export default function Contact() {
  return (
    <main className="mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-2 md:items-start md:gap-16 md:px-10 lg:px-16">
      <section className="flex min-w-0 flex-col justify-center md:min-h-[36rem]">
        <h1 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">Contact us</h1>
        <ContactForm />
      </section>
      <div className="flex min-w-0 flex-col gap-6">
        <section className="overflow-hidden rounded-xl border border-ink/10 shadow-sm">
          <Map />
        </section>

        <section className="grid gap-1 rounded-xl bg-white/70 p-6 text-sm leading-6 shadow-sm sm:grid-cols-2">
          <p className="font-medium">Adolf Fredriks Kyrkogata 13</p>
          <p>111 37 Stockholm</p>
          <p className="mt-2">Tel: 08-21 54 40</p>
          <p className="mt-2">Fax: 08-21 54 42</p>
          <p className="mt-2 sm:col-span-2">info@wagnsson.com</p>
        </section>
      </div>
    </main>
  );
}
