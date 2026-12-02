import axios from "axios";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export const fetchMongoStatus = async () => {
  const response = await axios.get(`${HTTP_SERVER}/lab6/mongo-status`);
  return response.data;
};
