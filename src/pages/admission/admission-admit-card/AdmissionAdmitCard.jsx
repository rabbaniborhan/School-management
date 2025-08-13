import Image from "next/image";
import images from "../../../assets";

const AdmissionAdmitCard = () => {
  return (
    <div className="w-11/12 mx-auto">
      <div className="relative bg-white border border-gray-300 shadow-lg p-10">
        {/* Watermark Logo */}
        <div className="absolute inset-0 flex justify-center items-center opacity-10 pointer-events-none">
          <Image
            src={images.bigLogo}
            height={550}
            width={550}
            alt="Watermark"
          />
        </div>

        {/* Header */}
        <div className="text-center relative z-10">
          <Image
            src={images.schoolLogo}
            alt="School Logo"
            className="mx-auto mb-3"
          />
          <h2 className="text-3xl font-bold">
            Purba Rampura High School & College
          </h2>
          <p className="text-sm text-gray-600">68, East Rampura, Dhaka</p>
          <h3 className="font-semibold text-xl mt-3">
            Admit Card - 2022
            <div className="bg-gray-400 h-[1px] w-52 mx-auto mt-1"></div>
          </h3>
        </div>

        {/* Student Info */}
        <div className="relative z-10 mt-10">
          <div className="flex justify-between mb-8">
            <Image src={images.qr} height={100} width={100} alt="QR Code" />
            <Image
              src={images.studentImage}
              height={120}
              width={120}
              alt="Student"
            />
          </div>

          {/* Grid Layout for Details */}
          <div className="grid grid-cols-2 gap-8">
            {/* Left Section */}
            <div className="space-y-4">
              {[
                ["Name", "Mahmudul Haque"],
                ["Father's Name", "Anamul Haque"],
                ["Mother's Name", "Hosneara Pervin"],
                ["Class", "Nine"],
                ["Exam Date", "11/12/20022"],
              ].map(([label, value], i) => (
                <div key={i} className="flex">
                  <span className="font-semibold w-32">{label}</span>
                  <span className="mx-2">:</span>
                  <span className="font-bold">{value}</span>
                </div>
              ))}
            </div>

            {/* Right Section */}
            <div>
              <div className="flex items-center gap-3">
                <span className="font-semibold">Roll</span>
                <span>:</span>
                <div className="flex gap-1">
                  {Array(6)
                    .fill("2")
                    .map((digit, i) => (
                      <span
                        key={i}
                        className="px-4 border border-gray-700 font-semibold text-lg"
                      >
                        {digit}
                      </span>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="relative z-10 mt-14 text-sm space-y-4 leading-relaxed">
          <h3 className="font-bold text-xl mb-4">
            নির্দেশাবলীঃ
            <div className="bg-gray-400 h-[1px] w-52 mt-1"></div>
          </h3>
          <p>
            ১. অনলাইনে প্রদত্ত প্রবেশপত্র অবশ্যই A4 সাইজের অফসেট কাগজে কালার
            প্রিন্ট করতে হবে...
          </p>
          <p>
            ২. Pay Slip Download করার জন্য এখানে ক্লিক করুন এবং Student
            Applicant Copy...
          </p>
          <p>
            ৩. Download কৃত Pay Slip ও Applicant Copy সংশ্লিষ্ট প্রতিষ্ঠানে জমা
            দিন...
          </p>
          <p>
            ৪. Online এ Admission Fee Payment এর জন্য Student ID জানা আবশ্যক...
          </p>
          <p>৫. Pay Slip Download করার জন্য এখানে ক্লিক করুন...</p>
          <p>
            ৬. Download কৃত Pay Slip ও Applicant Copy সংশ্লিষ্ট প্রতিষ্ঠানে জমা
            দিন...
          </p>
        </div>

        {/* Footer Signatures */}
        <div className="flex justify-between mt-20 relative z-10">
          <div>
            <div className="bg-gray-800 h-[1px] w-64 mb-1"></div>
            <p className="italic">Received By</p>
          </div>
          <div>
            <div className="bg-gray-800 h-[1px] w-64 mb-1"></div>
            <p className="italic">Payment By</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 mt-8 mb-16">
        <button className="bg-yellow hover:bg-yellow-600 text-white py-2 px-6 rounded shadow">
          Print
        </button>
        <button className="bg-primary text-white py-2 px-6 rounded shadow">
          Download
        </button>
      </div>
    </div>
  );
};

export default AdmissionAdmitCard;
