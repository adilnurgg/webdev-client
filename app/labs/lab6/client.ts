import axios from "axios";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export const fetchMongoStatus = async () => {
  const response = await axios.get(`${HTTP_SERVER}/lab6/status`);
  return response.data;
};
export const findAll = async () => {
  const response = await axios.get(`${HTTP_SERVER}/lab6/todos`);
  return response.data;
};
export const findCompleted = async () => {
  const response = await axios.get(`${HTTP_SERVER}/lab6/todos?completed=true`);
  return response.data;
};
export const findById = async (todoId: string) => {
  const response = await axios.get(`${HTTP_SERVER}/lab6/todos/${todoId}`);
  return response.data;
};
export const create = async (title: string) => {
  const response = await axios.post(`${HTTP_SERVER}/lab6/todos`, { title });
  return response.data;
};
export const update = async (todoId: string, completed: boolean) => {
  const response = await axios.put(`${HTTP_SERVER}/lab6/todos/${todoId}`, { completed });
  return response.data;
};
export const deleteTodo = async (todoId: string) => {
  const response = await axios.delete(`${HTTP_SERVER}/lab6/todos/${todoId}`);
  return response.data;
};
