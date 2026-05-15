function Home() {
  return (
    <div className="bg-white flex justify-center min-h-[80vh]">
      <div className="container grid grid-cols-2 items-center px-8">
        <div className="flex flex-col gap-6">
          <h2 className="text-5xl font-bold text-slate-900">Seja Bem Vindo!</h2>

          <p className="text-xl text-slate-600">
            Tecnologia, saúde e inovação em um só lugar.
          </p>

          <div className="flex justify-start">
            
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src="https://media.discordapp.net/attachments/1142881565114908773/1504827339505270885/js14_farma.png?ex=6a08672c&is=6a0715ac&hm=19f0fbc21bd560cab04726fa251ced26c57d4c0543fab7438c2a7683618cd6ec&=&format=webp&quality=lossless&width=968&height=968"
            alt="Imagem Home"
            className="w-2/3 drop-shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
