import css from "./App.module.css";
import Alert from "@mui/material/Alert";
import { useQuery } from "@tanstack/react-query";
import { fetchNotes } from "../../services/noteService";
import { useDebouncedCallback } from "use-debounce";
import { BallTriangle } from "react-loader-spinner";

import ReactPaginate from "react-paginate";
import NoteList from "../NoteList/NoteList";
import { useState } from "react";
import Modal from "../Modal/Modal";
import SearchBox from "../SearchBox/SearchBox";

export default function App() {
  const [query, setQuery] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [openModal, setOpenModal] = useState<boolean>(false);

  const handleChange = useDebouncedCallback(
    (evt: React.ChangeEvent<HTMLInputElement>) => {
      setQuery(evt.target.value);
    },
    1000
  );
  // console.log(data);
  const { data, isFetching, isError } = useQuery({
    queryKey: ["notes", query, page],
    queryFn: () => fetchNotes(query, page),
    // placeholderData: keepPreviousData,
  });
  console.log(isError);
  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onChange={handleChange} />
        {data !== undefined && data?.totalPages > 1 && (
          <ReactPaginate
            pageCount={data?.totalPages}
            pageRangeDisplayed={5}
            marginPagesDisplayed={1}
            onPageChange={({ selected }) => setPage(selected + 1)}
            forcePage={page - 1}
            containerClassName={css.pagination}
            activeClassName={css.active}
            nextLabel="→"
            previousLabel="←"
          />
        )}
        <button className={css.button} onClick={() => setOpenModal(!openModal)}>
          Create note +
        </button>
        {openModal && <Modal onClose={() => setOpenModal(!openModal)} />}
      </header>

      {isFetching ? (
        <div className={css.loaderInPlace}>
          <BallTriangle
            height={400}
            width={400}
            radius={4}
            color="#ec0000ff"
            ariaLabel="ball-triangle-loading"
            wrapperStyle={{}}
            wrapperClass=""
            visible={true}
          />
        </div>
      ) : isError ? (
        <Alert variant="filled" severity="error">
          Вибач, сталася помилка.
        </Alert>
      ) : !data || data.notes.length === 0 ? (
        <Alert variant="filled" severity="warning">
          Не бачу такої нотатки.
        </Alert>
      ) : (
        <NoteList notes={data.notes} />
      )}
    </div>
  );
}
