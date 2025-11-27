import axios from "axios";

const getAll = async (db: string) => {
  const res = await axios.get(`/api/gett/${db}`);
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
  const res = await axios.delete(`/api/delete/${id}&${db}`)
  return res.data.data
}

const insertOrder = async (data: any) => {
  const res = await axios.post("/api/uploadOrder", data);
  return res.data.data;
};

const getOrders = async () => {
  const res = await axios.get("/api/orders");
  return res.data.data;
};

const updateOrder = async (data: any) => {
  const res = await axios.put("/api/updateOrder", data);
  return res.data.data;
};

const signIn = async (data: any) => {
  const res = await axios.post("/api/signin", data);
  return res.data.data;
};

const getSession = async () => {
  const res = await axios.get("/api/getSession");
  return res.data.res.data.session;
};

const signOut = async () => {
  const res = await axios.post("api/signout", {});
  return res.data.data;
};

export default {
  getAll,
  getOne,
  upsert,
  deleteOne,
  insertOrder,
  getOrders,
  updateOrder,
  signIn,
  getSession,
  signOut,
};
