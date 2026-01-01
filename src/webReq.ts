import axios from "axios";
import type { AxiosResponse } from "axios";
const API_URL = `https://jsonplaceholder.typicode.com/todos/1`;

interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const fetchDataUsingAxios = async () => {
  try {
    const res: AxiosResponse<Todo> = await axios.get(API_URL);
    console.log(res.data);
  } catch (err: any) {
    if (axios.isAxiosError(err)) {
      console.log(err.message);
      if (err.response) {
        console.log(err.response.status);
      }
    }
  }
};

const fetchDataUsingFetch = async () => {
  try {
    const res: Response = await fetch(API_URL);
    if (!res.ok) {
      throw new Error(`HTTP ERR: ${res.status}`);
    }

    const json: Todo = await res.json();
    console.log(json);
  } catch (err: any) {
    if (err) {
      console.log(err);
    }
  }
};

export const webReq = async () => {
  console.log("webReq");
  // await fetchDataUsingAxios();
  // await fetchDataUsingFetch();
  console.log("Promise.ALL");
  const promise = await Promise.all([
    fetchDataUsingAxios(),
    fetchDataUsingFetch(),
  ]);
  // console.log(promise);
};
