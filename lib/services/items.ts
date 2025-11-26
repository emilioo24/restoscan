interface Data {
  name: string;
  description: string;
  price: number;
  category: string;
}

import axios from "axios";

const getAll = async () => {
  const res = await axios.get("/api/items");
  return res.data.data;
};

const getOne = async (id: any) => {
  const res = await axios.get(`/api/get/${id}`);
  return res.data.data;
};

const insert = async (data: Data) => {
  const res = await axios.post("/api/insert", data);
  return res.data.data;
};

const update = async (data: Data) => {
  const res = await axios.put("/api/updateItem", data);
  return res.data.data;
};

const deleteItem = async (id: any) => {
  const res = await axios.delete(`/api/delete/${id}`);
  return res.data.data;
};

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

const getTables = async () => {
  const res = await axios.get("/api/getTables");
  return res.data.data;
};

const insertTable = async (data: any) => {
  const res = await axios.post("/api/insertTable", data);
  return res.data.data;
};

const deleteTable = async (id: number) => {
  const res = await axios.delete(`/api/deleteTable/${id}`);
  return res.data.data;
};

const getOneTable = async (id: number) => {
  const res = await axios.get(`/api/getOneTable/${id}`);
  return res.data.data;
};

export default {
  getAll,
  getOne,
  insert,
  update,
  deleteItem,
  insertOrder,
  getOrders,
  updateOrder,
  signIn,
  getSession,
  signOut,
  getTables,
  insertTable,
  deleteTable,
  getOneTable,
};
