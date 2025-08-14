import Image from "next/image";
import React from "react";
import images from "./../../../assets/index";
import MarkSheetTableData from "./MarkSheetTableData";

const MarkSheet = ({ reportData }) => {
  return (
    <div className=" mt-10">
      <div className=" rounded bg-white p-10 shadow-lg  border border-gray-200">
        {/* Header Section */}
        <header className="relative z-10 pt-8 pb-6 text-center space-y-3">
          <div className="mx-auto w-24 h-24 relative">
            <Image
              src={images.schoolLogo}
              alt="School Logo"
              fill
              className="object-contain"
            />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 font-serif">
            Purba Rampura High School & College
          </h1>
          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-gray-700">
              Annual Examination - 2022
            </h2>
            <div className="w-48 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto" />
            <p className="text-gray-600 text-sm uppercase tracking-wider">
              Academic Transcript
            </p>
          </div>
        </header>

        {/* Student Information */}
        <section className="relative z-10 px-6 py-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-700 border-b pb-2">
                Student Information
              </h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                {[
                  { label: "Name", value: reportData?.name },
                  { label: "Father's Name", value: reportData?.father },
                  { label: "Mother's Name", value: reportData?.mother },
                  { label: "Class", value: reportData?.class },
                  { label: "Roll", value: reportData?.roll },
                  { label: "Registration", value: reportData?.registration },
                ].map((item, index) => (
                  <React.Fragment key={index}>
                    <div className="flex items-center gap-x-4">
                      <p className="text-gray-600 font-medium">{item.label}</p>
                      <p className="text-gray-500">:</p>
                    </div>

                    <p className="font-semibold text-gray-800 truncate">
                      {item.value || "—"}
                    </p>
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-700 border-b pb-2">
                Examination Details
              </h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                {[
                  { label: "Date", value: reportData?.date },
                  { label: "Position", value: reportData?.position },
                ].map((item, index) => (
                  <React.Fragment key={index}>
                    <div className="flex items-center gap-x-4">
                      {" "}
                      <p className="text-gray-600 font-medium">{item.label}</p>
                      <p className="text-gray-500">:</p>
                    </div>

                    <p className="font-semibold text-gray-800">
                      {item.value || "—"}
                    </p>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Marks Table */}
        <table className="w-full  my-10 border-[0.5px] border-gray-500 relative">
          <thead>
            <tr>
              <th className="border-[0.5px] border-gray-500" rowSpan={4}>
                Subject Code
              </th>
              <th className="border-[0.5px] border-gray-500" rowSpan={4}>
                Subjects
              </th>
              <th className="border-[0.5px] border-gray-500" colSpan={6}>
                Marks
              </th>
              <th className="border-[0.5px] border-gray-500" rowSpan={4}>
                GPA
              </th>
            </tr>

            <tr>
              <th className="border-[0.5px] border-gray-500" colSpan={2}>
                MCQ
              </th>
              <th className="border-[0.5px] border-gray-500" colSpan={2}>
                CQ
              </th>
              <th className="border-[0.5px] border-gray-500" colSpan={2}>
                Total
              </th>
            </tr>
          </thead>

          {reportData?.marks?.map((item) => (
            <MarkSheetTableData reportData={item} />
          ))}
          <tbody>
            <tr>
              <td className=" py-4" colSpan={5}></td>
              <td className="text-center font-semibold text-base border-[0.5px] border-gray-500">
                Total of
              </td>
              <td
                colSpan={2}
                className="text-center font-semibold text-base border-[0.5px] border-gray-500"
              >
                {reportData?.totalOf}
              </td>
              <td className="text-center font-bold text-md relative">
                <span className="absolute lg:top-[-130px] -top-[250px] left-1/2 -translate-x-1/2 -translate-y-1/2">
                  {reportData?.gpa}
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        {/* Signatures */}
        {/* <section className="relative z-10 px-6 py-8 mt-12">
          <div className="flex flex-col md:flex-row justify-between gap-6">
            <div className="flex-1">
              <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-400 to-transparent mb-2" />
              <p className="text-gray-600 text-center md:text-left">
                Controller of Examination
              </p>
            </div>
            <div className="flex-1">
              <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-400 to-transparent mb-2" />
              <p className="text-gray-600 text-center md:text-right">
                Principal Signature
              </p>
            </div>
          </div>
        </section> */}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-4 mt-8">
        <button className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg shadow-md transition-colors duration-200">
          Print Transcript
        </button>
        <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition-colors duration-200">
          Download PDF
        </button>
      </div>
    </div>
  );
};

export default MarkSheet;
