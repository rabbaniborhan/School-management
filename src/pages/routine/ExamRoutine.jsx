import Image from "next/image";
import { useRef } from "react";
import images from "../../assets";
import ExamRoutineTableData from "./ExamRoutineTableData";

const ExamRoutine = ({ tableData }) => {
  const tableRef = useRef();
  const handlePrint = () => {
    if (!tableRef.current) return;
    const printContents = tableRef.current.innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    // window.location.reload(); // reload to restore event listeners & page
  };
  return (
    <div>
      <div
        ref={tableRef}
        className="lg:w-9/12 mx-auto py-10 lg:px-10 px-5 bg-white text-primary-text relative border border-gray-300 min-h-[600px]"
      >
        {/* Background logo */}
        <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
          <Image
            alt="monogram"
            src={images.bigLogo}
            height={600}
            width={600}
            className="opacity-10"
          />
        </div>

        {/* Header */}
        <div className="text-center space-y-2 relative z-10">
          <Image alt="school logo" src={images.schoolLogo} />
          <h2 className="text-3xl font-bold">
            Purba Rampura High School & College
          </h2>
          <h3 className="font-semibold text-xl flex flex-col justify-center items-center gap-1">
            Exam Routine - 2022
            <span className="bg-gray-400 py-[1px] w-52"></span>
          </h3>
          <p>Class - </p>
        </div>

        {/* Table */}
        <table className="border-collapse w-full my-10 text-gray-600 relative z-10">
          <thead>
            <tr>
              <th className="border-[0.5px] border-gray-400 py-2 px-3">Date</th>
              <th className="border-[0.5px] border-gray-400 py-2 px-3">Time</th>
              <th className="border-[0.5px] border-gray-400 py-2 px-3">
                Subject
              </th>
            </tr>
          </thead>
          {tableData?.map((item, i) => (
            <ExamRoutineTableData key={i} data={item} />
          ))}
        </table>
      </div>

      {/* Buttons */}
      <div className="flex justify-end items-end gap-3 w-11/12 mx-auto my-16">
        <button
          onClick={handlePrint}
          className="bg-yellow text-white py-3 w-36 rounded"
        >
          Print
        </button>
        <button className="bg-primary text-white py-3 w-36 rounded">
          Download
        </button>
      </div>
    </div>
  );
};

export default ExamRoutine;
