"use client";

import React, { useState } from "react";
import CustomButton from "../button/CustomButton";
import { CustomTableProps } from "@/types/TableType";

const CustomTable = <T,>({
  columns,
  data,
  pageSize = 5,
  tableTitle,
}: CustomTableProps<T>) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const currentData = data.slice(startIndex, startIndex + pageSize);

  const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <div className="relative flex flex-col min-w-0 mb-6 break-words bg-white shadow-xl rounded-2xl">
      {tableTitle && (
        <div className="p-4 sm:p-6 rounded-t-2xl">
          <h6 className="text-lg sm:text-[22px] font-bold text-slate-700">
            {tableTitle}
          </h6>
        </div>
      )}

      {/* Responsive scroll container */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden text-nowrap">
          <thead className="bg-gray-100">
            <tr>
              {columns.map((col,key) => (
                <th
                  key={key}
                  className="text-left px-3 sm:px-5 py-3 text-gray-700 font-semibold text-sm sm:text-base"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentData.map((row, index) => (
              <tr
                key={index}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                {columns.map((col, items) => (
                  <td
                    key={items}
                    className="px-3 sm:px-5 py-2 text-xs sm:text-sm text-gray-600"
                  >
                    {col.render
                      ? col.render(row)
                      : (row[col.key] as React.ReactNode)}
                  </td>
                ))}
              </tr>
            ))}
            {currentData.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center py-4 text-gray-500"
                >
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-wrap justify-center items-center gap-2 my-4 sm:my-6 px-2">
          {/* Prev Button */}
          <CustomButton
            onClick={handlePrev}
            className="px-3 sm:px-4"
            disabled={currentPage === 1}
          >
            ← Prev
          </CustomButton>

          {/* Page Numbers */}
          <div className="flex flex-wrap items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <CustomButton
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full 
                  transition shadow-sm border border-gray-200
                  ${
                    currentPage === page
                      ? "bg-gradient-to-r from-orange-500 to-red-500 text-white border-none"
                      : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
              >
                {page}
              </CustomButton>
            ))}
          </div>

          {/* Next Button */}
          <CustomButton
            onClick={handleNext}
            className="px-3 sm:px-4"
            disabled={currentPage === totalPages}
          >
            Next →
          </CustomButton>
        </div>
      )}
    </div>
  );
};

export default CustomTable;
