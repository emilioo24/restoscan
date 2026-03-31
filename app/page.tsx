import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Link from "next/link";

export default () => {
  return (
    <div className="default">
      <Header />
      <main>
        {/* Hero */}
        <section className="text-center py-20 px-4">
          <h1 className="text-4xl font-bold mb-4">Bienvenido a RestoScan</h1>
          <p className="text-gray-400 text-lg mb-8 max-w-md mx-auto">
            Escanea el código QR de tu mesa para ver el menú y hacer tu pedido al instante.
          </p>
          <Link
            href="/reserve"
            className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Hacer una reserva
          </Link>
        </section>

        {/* Features */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto px-4 pb-16">
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-3xl mb-3">📱</div>
            <h3 className="font-semibold mb-2">Pedido desde tu mesa</h3>
            <p className="text-gray-400 text-sm">Escanea el QR y haz tu pedido sin esperar al mozo.</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="font-semibold mb-2">Rápido y simple</h3>
            <p className="text-gray-400 text-sm">Sin descargas ni registros. Funciona directo desde el navegador.</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-3xl mb-3">📅</div>
            <h3 className="font-semibold mb-2">Reservas en línea</h3>
            <p className="text-gray-400 text-sm">Reserva tu mesa con anticipación fácilmente.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};
