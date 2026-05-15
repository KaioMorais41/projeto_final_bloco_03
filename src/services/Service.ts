import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000",
});

export default api;

export const cadastrarUsuario = async (url: string, dados: object) => {
  const resposta = await api.post(url, dados);
  return resposta.data;
};

export const login = async (url: string, dados: object) => {
  const resposta = await api.post(url, dados);
  return resposta.data;
};

export const buscar = async (url: string, header: object) => {
  const resposta = await api.get(url, header);
  return resposta.data;
};

export const cadastrar = async (
  url: string,
  dados: object,
  header: object
) => {
  const resposta = await api.post(url, dados, header);
  return resposta.data;
};

export const atualizar = async (
  url: string,
  dados: object,
  header: object
) => {
  const resposta = await api.put(url, dados, header);
  return resposta.data;
};


export const deletar = async (url: string, header: object) => {
  await api.delete(url, header);
};