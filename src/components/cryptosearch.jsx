import { useState, useEffect } from "react";
import axios from "axios";
import "./cryptosearch.css";

function Cryptosearch() {
  const [cryptos, setCryptos] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedCrypto, setSelectedCrypto] = useState(null); // Estado para la cripto seleccionada

  // Carga inicial de datos de la API
  useEffect(() => {
    setLoading(true);
    axios
      .get("https://api.coingecko.com/api/v3/coins/markets", {
        params: {
          vs_currency: "usd",
          order: "market_cap_desc",
          per_page: 50,
          page: 1,
          sparkline: false,
        },
      })
      .then((res) => {
        setCryptos(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Error al cargar criptomonedas");
        setLoading(false);
      });
  }, []);

  // Estado para controlar "loading" al escribir (simular búsqueda)
  useEffect(() => {
    if (search === "") return;

    setLoading(true);
    const timeoutId = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [search]);

  // Filtrar las criptos según búsqueda
  const filteredCryptos = cryptos.filter((crypto) =>
    crypto.name.toLowerCase().includes(search.toLowerCase())
  );

  // Función para abrir modal con detalles
  const handleSelectCrypto = (crypto) => {
    setSelectedCrypto(crypto);
  };

  // Función para cerrar modal
  const handleCloseModal = () => {
    setSelectedCrypto(null);
  };

  return (
    <div className="crypto-search">
      <h2>Buscar Criptomoneda 🔎</h2>
      <input
        type="text"
        placeholder="Ej: Bitcoin, Ethereum..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Cargando...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <div className="crypto-list">
          {filteredCryptos.length === 0 ? (
            <p>No se encontraron resultados.</p>
          ) : (
            filteredCryptos.map((crypto) => (
              <div
                key={crypto.id}
                className="crypto-card"
                onClick={() => handleSelectCrypto(crypto)}
                style={{ cursor: "pointer" }}
              >
                <img src={crypto.image} alt={crypto.name} width={30} />
                <span>
                  {crypto.name} ({crypto.symbol.toUpperCase()})
                </span>
                <span>💵 ${crypto.current_price.toLocaleString()}</span>
              </div>
            ))
          )}
        </div>
      )}

      
      {selectedCrypto && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={handleCloseModal}>
              X
            </button>
            <h2>{selectedCrypto.name} ({selectedCrypto.symbol.toUpperCase()})</h2>
            <img src={selectedCrypto.image} alt={selectedCrypto.name} width={60} />
            <p>Precio actual: ${selectedCrypto.current_price.toLocaleString()}</p>
            <p>Market Cap: ${selectedCrypto.market_cap.toLocaleString()}</p>
            <p>Capitalización total: ${selectedCrypto.total_volume.toLocaleString()}</p>
            <p>Alta 24h: ${selectedCrypto.high_24h.toLocaleString()}</p>
            <p>Baja 24h: ${selectedCrypto.low_24h.toLocaleString()}</p>
            <p>Última actualización: {new Date(selectedCrypto.last_updated).toLocaleString()}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cryptosearch;