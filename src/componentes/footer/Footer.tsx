function Footer() {
  return (
    <div className="bg-indigo-600 text-white">
      <div className="container mx-auto py-4 flex justify-center">
        <p className="text-center text-sm tracking-wide">
          ✨ Sua saúde merece cuidado especial. ✨ <br />
          Compromisso com a saúde, qualidade no atendimento e confiança em cada
          detalhe.
          <br />
          <span className="font-semibold">
            Farmácia JS14 © {new Date().getFullYear()}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Footer;
