import Image from "next/image";
import images from "../../assets";

const SchoolPaymentSlip = () => {
  return (
    <div className="lg:w-3/4 w-11/12 mx-auto my-10 font-sans">
      {/* Card Container */}
      <div className="bg-white border border-gray-300 shadow-md rounded-lg relative overflow-hidden">
        {/* Watermark Logo */}
        <div className="absolute inset-0 flex justify-center items-center opacity-5">
          <Image
            src={images.bigLogo}
            height={450}
            width={450}
            alt="Watermark"
          />
        </div>

        {/* Header */}
        <div className="relative text-center p-6 border-b border-gray-200">
          <Image
            src={images.schoolLogo}
            alt="School Logo"
            className="mx-auto mb-2"
          />
          <h2 className="text-2xl font-bold">
            Purba Rampura High School & College
          </h2>
          <p className="text-gray-600 text-sm">68, East Rampura, Dhaka</p>
          <h3 className="text-lg font-semibold mt-3">
            Payment Slip - 2022
            <span className="block h-[2px] bg-gray-800 w-48 mx-auto mt-1"></span>
          </h3>
        </div>

        {/* Due Date */}
        <div className="flex justify-end pr-6 mt-4">
          <div className="flex items-center gap-2 border-b border-gray-800 pb-1">
            <p className="font-semibold">Due Date</p>
            <span>:</span>
            <p>20/07/2022</p>
          </div>
        </div>

        {/* Student Info */}
        <div className="px-6 mt-8 lg:flex justify-between gap-10">
          {/* Left Info */}
          <div className="flex">
            <div className="font-semibold space-y-3">
              <p>Name</p>
              <p>Class</p>
              <p>Roll No</p>
            </div>
            <div className="mx-6 space-y-3">
              <p>:</p>
              <p>:</p>
              <p>:</p>
            </div>
            <div className="space-y-3">
              <p>Shanto Kumar</p>
              <p>Ten</p>
              <p>9120</p>
            </div>
          </div>

          {/* Right Info */}
          <div className="flex mt-6 lg:mt-0">
            <div className="font-semibold space-y-3">
              <p>Section</p>
              <p>Session</p>
              <p>Phone</p>
            </div>
            <div className="mx-6 space-y-3">
              <p>:</p>
              <p>:</p>
              <p>:</p>
            </div>
            <div className="space-y-3">
              <p>A</p>
              <p>2022</p>
              <p>01647622755</p>
            </div>
          </div>
        </div>

        {/* Fees Table */}
        <div className="overflow-x-auto px-6 mt-8">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-2 px-4 border">Sl</th>
                <th className="py-2 px-4 border">Description</th>
                <th className="py-2 px-4 border">Month</th>
                <th className="py-2 px-4 border">Amount</th>
                <th className="py-2 px-4 border">Due</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-50">
                <td className="py-2 px-4 border text-center">1</td>
                <td className="py-2 px-4 border text-center">Admission fee</td>
                <td className="py-2 px-4 border text-center"></td>
                <td className="py-2 px-4 border text-center">500</td>
                <td className="py-2 px-4 border text-center"></td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="py-2 px-4 border text-center">2</td>
                <td className="py-2 px-4 border text-center">Tuition fee</td>
                <td className="py-2 px-4 border text-center">Jan - June</td>
                <td className="py-2 px-4 border text-center">3000</td>
                <td className="py-2 px-4 border text-center">3000</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="py-2 px-4 border text-center">3</td>
                <td className="py-2 px-4 border text-center">Exam fee</td>
                <td className="py-2 px-4 border text-center"></td>
                <td className="py-2 px-4 border text-center">500</td>
                <td className="py-2 px-4 border text-center"></td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="py-2 px-4 border text-center">4</td>
                <td className="py-2 px-4 border text-center">
                  Registration fee
                </td>
                <td className="py-2 px-4 border text-center"></td>
                <td className="py-2 px-4 border text-center">2000</td>
                <td className="py-2 px-4 border text-center"></td>
              </tr>
              <tr className="font-bold bg-gray-50">
                <td className="py-2 px-4 border"></td>
                <td className="py-2 px-4 border"></td>
                <td className="py-2 px-4 border text-center">Total</td>
                <td className="py-2 px-4 border text-center">6000</td>
                <td className="py-2 px-4 border"></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Signatures */}
        <div className="flex justify-between px-6 mt-12 mb-8">
          <div className="text-center">
            <span className="block border-b border-gray-800 w-40 mx-auto mb-1"></span>
            <p className="italic font-medium">Received By</p>
          </div>
          <div className="text-center">
            <span className="block border-b border-gray-800 w-40 mx-auto mb-1"></span>
            <p className="italic font-medium">Payment By</p>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-4 mt-6">
        <button className="bg-yellow hover:bg-yellow-600 transition text-white py-2 px-6 rounded shadow">
          Print
        </button>
        <button className="bg-primary hover:bg-primary-dark transition text-white py-2 px-6 rounded shadow">
          Download
        </button>
      </div>
    </div>
  );
};

export default SchoolPaymentSlip;
