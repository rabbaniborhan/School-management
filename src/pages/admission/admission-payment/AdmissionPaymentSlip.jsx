import Image from "next/image";
import images from "../../../assets";

const AdmissionPaymentSlip = () => {
  return (
    <div className="lg:w-3/4 w-full mx-auto relative">
      {/* Background big logo */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none opacity-10">
        <Image
          src={images.bigLogo}
          alt="School Logo Watermark"
          height={450}
          width={450}
        />
      </div>

      <div className="w-full pt-5 pb-1 lg:px-10 text-primary-text bg-white border border-gray-300 relative z-10">
        <div className="text-center space-y-2">
          <Image src={images.schoolLogo} alt="School Logo" />
          <h2 className="text-3xl font-bold">
            Purba Rampura High School & College
          </h2>
          <p className="text-primary-text text-sm">68, East Rampura, Dhaka</p>
          <h3 className="text-xl font-semibold flex flex-col justify-center items-center gap-1">
            Payment Slip - 2022
            <span className="bg-gray-800 py-[1px] w-48"></span>
          </h3>
        </div>

        <div className="w-full px-5 mx-auto my-14">
          <div className="flex justify-end mt-5 mb-16">
            <div className="flex items-center gap-x-4 border-b-2 px-2 border-gray-800">
              <p className="font-semibold">Due Date</p>
              <p>:</p>
              <p>20/07/2022</p>
            </div>
          </div>

          {/* Student Info */}
          <div className="flex justify-between capitalize">
            <div className="flex">
              <div className="space-y-4 font-semibold text-base">
                <p>Student name</p>
                <p>Father's name</p>
                <p>Mother's name</p>
              </div>
              <div className="mx-14 space-y-4">
                <p>:</p>
                <p>:</p>
                <p>:</p>
              </div>
              <div className="space-y-4 text-md">
                <p>Shanto Kumar</p>
                <p>Abdul Rahim</p>
                <p>Amena Begum</p>
              </div>
            </div>

            <div className="flex">
              <div className="font-semibold text-base space-y-4">
                <p>Roll no</p>
                <p>Session</p>
                <p>Phone</p>
              </div>
              <div className="ml-8 mr-10 space-y-4">
                <p>:</p>
                <p>:</p>
                <p>:</p>
              </div>
              <div className="text-md space-y-4">
                <p>9120</p>
                <p>2022</p>
                <p>01647622755</p>
              </div>
            </div>
          </div>

          {/* Table */}
          <table className="w-full mx-auto mt-10 mb-[450px] border-collapse">
            <thead>
              <tr className="border border-gray-300">
                <th className="py-1 px-5 font-bold">Sl</th>
                <th className="py-1 px-5 font-bold">Description</th>
                <th className="py-1 px-5 font-bold">Month</th>
                <th className="py-1 px-5 font-bold">Amount</th>
                <th className="py-1 px-5 font-bold">Due</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border border-gray-300">
                <td className="py-1 px-5 text-center font-semibold">1</td>
                <td className="py-1 px-5 text-center font-semibold">
                  Admission form fee
                </td>
                <td className="py-1 px-5 text-center font-semibold"></td>
                <td className="py-1 px-5 text-center font-semibold">200</td>
                <td className="py-1 px-5 text-center font-semibold"></td>
              </tr>
              <tr>
                <td></td>
                <td></td>
                <td className="py-1 px-5 text-center font-semibold">Total</td>
                <td className="py-1 px-5 text-center font-semibold">200</td>
                <td></td>
              </tr>
            </tbody>
          </table>

          {/* Signatures */}
          <div className="flex justify-between mt-40">
            <div className="italic font-semibold text-md">
              <span className="bg-gray-800 py-[0.5px] w-64 block"></span>
              Received By
            </div>
            <div className="italic font-semibold text-md">
              <span className="bg-gray-800 py-[0.5px] w-64 block"></span>
              Payment By
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdmissionPaymentSlip;
