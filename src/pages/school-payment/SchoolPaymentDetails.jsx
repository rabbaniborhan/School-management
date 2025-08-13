
const SchoolPaymentDetails = () => {
  return (
    <div className="space-y-8">
      {/* Student Details */}
      <div className="lg:w-3/4 w-11/12 mx-auto bg-white border border-gray-200 shadow-sm rounded-lg p-6 lg:p-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="flex gap-6">
            <div className="space-y-3 font-semibold text-gray-700">
              <p>Student Name</p>
              <p>Class</p>
              <p>Roll No</p>
            </div>
            <div className="space-y-3 text-gray-600">
              <p>: Shanto Kumar</p>
              <p>: Ten</p>
              <p>: 9120</p>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex gap-6">
            <div className="space-y-3 font-semibold text-gray-700">
              <p>Section</p>
              <p>Session</p>
              <p>Phone</p>
            </div>
            <div className="space-y-3 text-gray-600">
              <p>: A</p>
              <p>: 2022</p>
              <p>: 01647622755</p>
            </div>
          </div>
        </div>

        {/* Payment Table */}
        <div className="overflow-x-auto mt-8">
          <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-teal-200 text-gray-800">
              <tr>
                <th className="py-3 px-5 text-left">Sl</th>
                <th className="py-3 px-5 text-left">Description</th>
                <th className="py-3 px-5 text-left">Month</th>
                <th className="py-3 px-5 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="bg-white">
                <td className="py-3 px-5">1</td>
                <td className="py-3 px-5">Admission Fee</td>
                <td className="py-3 px-5">Jan - June</td>
                <td className="py-3 px-5 text-right">500</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="py-3 px-5">2</td>
                <td className="py-3 px-5">Tuition Fee</td>
                <td className="py-3 px-5">-</td>
                <td className="py-3 px-5 text-right">3000</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-5">3</td>
                <td className="py-3 px-5">Exam Fee</td>
                <td className="py-3 px-5">-</td>
                <td className="py-3 px-5 text-right">500</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="py-3 px-5">4</td>
                <td className="py-3 px-5">Registration Fee</td>
                <td className="py-3 px-5">-</td>
                <td className="py-3 px-5 text-right">2000</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Payment Confirmation */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mt-8 gap-6">
          <div>
            <div className="flex gap-3 items-center">
              <p className="font-semibold text-gray-700">Payment Method:</p>
              <span className="text-gray-600">Bkash</span>
            </div>
            <div className="mt-4 flex items-center">
              <input
                type="checkbox"
                id="paymentCheck"
                className="w-4 h-4 text-teal-500 border-gray-300 rounded"
              />
              <label htmlFor="paymentCheck" className="ml-2 text-sm text-gray-500">
                I have checked the payment details properly and want to proceed.
              </label>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="flex gap-8">
            <div className="text-gray-700 font-semibold space-y-1">
              <p>Total Payable</p>
              <p>Paid</p>
              <p className="text-red-500">Due</p>
            </div>
            <div className="text-gray-700 font-semibold space-y-1 text-right">
              <p>2000</p>
              <p>1500</p>
              <p className="text-red-500">500</p>
            </div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="w-3/4 flex justify-end gap-4 mx-auto">
        <button className="border border-teal-500 text-teal-500 py-2 px-6 rounded-lg hover:bg-teal-50 transition">
          Back
        </button>
        <button className="bg-primary text-white py-2 px-6 rounded-lg hover:bg-primary-dark transition">
          Download
        </button>
      </div>
    </div>
  );
};

export default SchoolPaymentDetails;
