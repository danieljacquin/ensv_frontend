import { useQuery } from "@tanstack/react-query"
import { getAll } from "../services/usersService"
import { useEffect, useState } from "react";

export const useUsers = () => {

  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const {data, isLoading, isError, error, isSuccess} =  useQuery({
    queryKey: ['users',{page, rowsPerPage}],
    queryFn: () => getAll({page, rowsPerPage}),
    staleTime: 1000 * 60 * 10,
    retry: false
  });

  //
  useEffect(() => {
    if(isSuccess) setTotal(data.pagination.total)
  },[isSuccess,data])

  const handlePageChange = (event: any, newPage: number) => {
    setPage(newPage);
  }

  const handleRowsPerPageChange = (event: any) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return {
    data,
    isLoading,
    isError,
    error,
    total,
    rowsPerPage,
    page,
    handlePageChange,
    handleRowsPerPageChange
  }
}
