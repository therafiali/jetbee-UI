export default function LegalNotice() {
  return (
    <main className="bg-white text-black font-['Raleway',sans-serif]">
      <section className="max-w-4xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <h1 className="text-4xl lg:text-5xl font-black mb-8">Legal Notice</h1>
        <div className="space-y-6 text-lg leading-relaxed">
          <p>
            This website is operated by Jetbee GmbH. The information provided on
            this page is for legal disclosure purposes and informs visitors about
            the operator of this service.
          </p>
          <p>
            <span className="font-bold">Company:</span> Jetbee GmbH
            <br />
            <span className="font-bold">Address:</span> Allee 23, D - 16303 Berlin
            <br />
            <span className="font-bold">Email:</span> info@jetbee.com
            <br />
            <span className="font-bold">Phone:</span> +49 30 60980660
          </p>
          <p>
            We make every effort to keep all information on this website up to
            date and accurate. Despite careful checks, we cannot guarantee that
            all content is always complete, correct, or current.
          </p>
        </div>
      </section>
    </main>
  );
}
