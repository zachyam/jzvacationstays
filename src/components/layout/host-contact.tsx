export function HostContact() {
  return (
    <section aria-labelledby="host-heading" className="my-10 border-t border-stone-200 pt-10">
      <h2 id="host-heading" className="text-2xl font-medium tracking-tight text-stone-900 md:text-3xl">
        Contact the host
      </h2>
      <p className="mt-3 text-lg font-light leading-relaxed text-stone-700">
        Questions about the home or your stay? Call or email us.
      </p>
      <div className="mt-3 flex flex-wrap gap-x-6 text-sky-900">
        <a className="py-3 underline underline-offset-4 hover:text-sky-700" href="tel:+18503592559">
          (850) 359-2559
        </a>
        <a className="min-w-0 break-all py-3 underline underline-offset-4 hover:text-sky-700" href="mailto:thejzrealestate@gmail.com">
          thejzrealestate@gmail.com
        </a>
      </div>
    </section>
  );
}
