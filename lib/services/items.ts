import axios from "axios";

const getAll = async (db: string) => {
  const res = await axios.get(`/api/getall/${db}`);
  return res.data.data;
};

const getOne = async (id: number, db: string) => {
  const res = await axios.get(`/api/single/${db}?id=${id}`);
  return res.data.data;
};

const upsert = async (data: any) => {
  const res = await axios.post("/api/upsert", data);
  return res.data.data;
};

const deleteOne = async (id: number, db: string) => {
  const res = await axios.delete(`/api/delete/${db}?id=${id}`)
  return res.data.data
}

const updateOrder = async (data: any) => {
  const res = await axios.put("/api/updateorder", data);
  return res.data.data;
};

const signIn = async (data: any) => {
  const res = await axios.post("/api/signin", data);
  return res.data.data;
};

const getSession = async () => {
  const res = await axios.get("/api/getSession");
  return res.data.data; // { id, user, exp }
};

const signOut = async () => {
  const res = await axios.post("/api/signout", {});
  return res.data.data;
};

const changePassword = async (password: string) => {
  const res = await axios.put("/api/account", { password });
  return res.data.data;
};

const update = async (data: any) => {
  const res = await axios.put("/api/update", data);
  return res.data.data;
};

export default {
  getAll,
  getOne,
  upsert,
  deleteOne,
  updateOrder,
  update,
  signIn,
  getSession,
  signOut,
  changePassword,
};
