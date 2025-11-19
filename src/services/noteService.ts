import axios from "axios";
import type { Note } from "../types/note";

const myKey = import.meta.env.VITE_NOTEHUB_API;
const BASE_URL = "https://notehub-public.goit.study/api/notes";

interface NoteHubRequest {
  notes: Note[];
  totalPages: number;
}

interface FormValues {
  title: string;
  content: string;
  tag: string;
}

export const fetchNotes = async (
  query: string,
  page: number
): Promise<NoteHubRequest> => {
  const option = {
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${myKey}`,
    },
  };
  const response = await axios.get<NoteHubRequest>(
    `${BASE_URL}?search=${query}&page=${page}&perPage=12`,
    option
  );
  return response.data;
};

// console.log(fetchNotes());
export const createNote = async (values: FormValues): Promise<FormValues> => {
  const option = {
    headers: {
      accept: "application/json",
      "Content-Type": "application/json",
      "Cache-Control": "no-cache",
      Authorization: `Bearer ${myKey}`,
    },
  };
  const response = await axios.post(`${BASE_URL}`, values, option);
  return response.data;
};

export const deleteNote = async (id: string) => {
  const option = {
    headers: {
      accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${myKey}`,
    },
  };

  const response = await axios.delete(`${BASE_URL}/${id}`, option);

  return response.data;
};
