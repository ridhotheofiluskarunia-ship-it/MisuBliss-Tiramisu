export default function Contact() {
  const openWhatsApp = () => {
    window.open("https://wa.me/6287884717585", "_blank");
  };

  return (
    <section id="contact" className="py-24 px-6 bg-pink-50">

      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-4xl font-bold text-pink-700">
          Get in Touch
        </h2>

        <p className="text-gray-500 mt-4">
          Order MisuBliss or ask anything 💕
        </p>

        <div className="mt-10 space-y-4 text-gray-700">

          <p>📞 +62 878-8471-7585</p>
          <p>📍 Malang, East Java</p>

        </div>

        <button
          onClick={openWhatsApp}
          className="mt-10 bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full transition"
        >
          Order via WhatsApp
        </button>

      </div>

    </section>
  );
}