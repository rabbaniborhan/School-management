import React from "react";
import images from "../../../assets";
import Image from "next/image";

const AdmissionMarkSheet = () => {
  const studentInfo = {
    name: "Mahmudul Haque",
    class: "BBA",
    roll: "117152",
    group: "Business studies",
    date: "11/12/20022",
    position: "60",
  };

  const results = [
    { label: "Test Score", value: "82.5" },
    { label: "Merit Score", value: "282.5" },
    { label: "Merit Position", value: "60" },
    { label: "Status", value: "Selected" },
  ];

  return (
    <div className="lg:w-4/5 mx-auto p-5 mt-10 lg:px-20 bg-white border border-gray-300 relative">
      {/* Watermark Logo */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
        <Image 
          src={images.bigLogo} 
          alt="School Watermark"
          height={450} 
          width={450} 
        />
      </div>

      {/* Header Section */}
      <header className="text-center space-y-2 relative z-10">
        <Image 
          src={images.schoolLogo} 
          alt="School Logo"
          className="mx-auto"
        />
        <h2 className="text-3xl font-bold">Purba Rampura High School & College</h2>
        <p className="text-sm text-gray-600">68, East Rampura, Dhaka</p>
        <h3 className="text-xl font-semibold flex flex-col items-center gap-1">
          Admission Test Examination - 2022
          <span className="bg-gray-400 h-px w-80"></span>
        </h3>
      </header>

      {/* Student Information */}
      <section className="my-14 relative z-10">
        {/* Flex container for student details */}
        <div className="flex flex-col lg:flex-row justify-between gap-8">
          {/* Left Column (Name, Class, Roll, Group) */}
          <div className="flex-1">
            <div className="grid grid-cols-[auto_auto_1fr] gap-x-4">
              <div className="space-y-5 font-semibold">
                <p>Name</p>
                <p>Class</p>
                <p>Roll</p>
                <p>Group</p>
              </div>
              <div className="space-y-5">
                <p>:</p>
                <p>:</p>
                <p>:</p>
                <p>:</p>
              </div>
              <div className="space-y-5 font-bold overflow-hidden">
                <p className="truncate">{studentInfo.name}</p>
                <p className="truncate">{studentInfo.class}</p>
                <p className="truncate">{studentInfo.roll}</p>
                <p className="truncate">{studentInfo.group}</p>
              </div>
            </div>
          </div>

          {/* Right Column (Date, Position) */}
          <div className="flex-1">
            <div className="grid grid-cols-[auto_auto_1fr] gap-x-4">
              <div className="font-semibold space-y-5">
                <p>Date</p>
                <p>Position</p>
              </div>
              <div className="space-y-5">
                <p>:</p>
                <p>:</p>
              </div>
              <div className="font-bold space-y-5 overflow-hidden">
                <p className="truncate">{studentInfo.date}</p>
                <p className="truncate">{studentInfo.position}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Results Table */}
        <table className="w-full mt-20 border-collapse">
          <thead>
            <tr>
              <th className="py-1 px-5 border border-gray-300 w-1/3"></th>
              <th className="py-1 px-5 border border-gray-300 text-left">Result</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result, index) => (
              <tr key={index}>
                <td className="py-1 px-5 border border-gray-300">{result.label}</td>
                <td className="py-1 px-5 border border-gray-300">{result.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default AdmissionMarkSheet;