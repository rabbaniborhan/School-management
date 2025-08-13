import Image from "next/image";
import { useState } from "react";
import images from "../../assets";

const AdmissionForm = ({ studentClass }) => {
  const [formData, setFormData] = useState({
    applicationClass: "",
    pscRoll: "",
    jscRoll: "",
    registrationNo: "",
    applicantName: "",
    fatherName: "",
    motherName: "",
    dob: "",
    phone: "",
    religion: "",
    bloodGroup: "",
    gender: "",
    nationality: "",
    presentAddress: "",
    permanentAddress: "",
    passingYear: "",
    result: "",
    institutionName: "",
    board: "",
    image: null,
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div>
      <meta name="viewport" content="width=1480"></meta>
      <div className="mx-auto py-10 px-5 bg-white text-primary-text border border-gray-300">
        <div className="text-center space-y-3">
          <Image src={images.schoolLogo} />
          <h2 className="text-3xl text-bold">
            Purba Rampura High School & College
          </h2>
          <p className="text-sm text-primary-text">68, East Rampura, Dhaka</p>
          <h3 className="text-semibold text-xl flex flex-col justify-center items-center gap-1">
            Admission Form -2022
            <span className="bg-gray-400 py-[1px] w-52"></span>
          </h3>
          <p>Class - {studentClass}</p>
        </div>

        {/* Admission from inputs */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {/* Application for Class */}
          <div>
            <label className="block font-medium mb-1">
              Application for Class
            </label>
            <input
              type="text"
              name="applicationClass"
              value={formData.applicationClass}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* PSC Roll No */}
          <div>
            <label className="block font-medium mb-1">P.S.C Roll No</label>
            <input
              type="text"
              name="pscRoll"
              value={formData.pscRoll}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* JSC Roll No */}
          <div>
            <label className="block font-medium mb-1">J.S.C Roll No</label>
            <input
              type="text"
              name="jscRoll"
              value={formData.jscRoll}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Registration No */}
          <div>
            <label className="block font-medium mb-1">Registration No</label>
            <input
              type="text"
              name="registrationNo"
              value={formData.registrationNo}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Applicant's Name */}
          <div>
            <label className="block font-medium mb-1">Applicant's Name</label>
            <input
              type="text"
              name="applicantName"
              value={formData.applicantName}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Father's Name */}
          <div>
            <label className="block font-medium mb-1">Father’s Name</label>
            <input
              type="text"
              name="fatherName"
              value={formData.fatherName}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Mother's Name */}
          <div>
            <label className="block font-medium mb-1">Mother’s Name</label>
            <input
              type="text"
              name="motherName"
              value={formData.motherName}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Date of Birth */}
          <div>
            <label className="block font-medium mb-1">Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block font-medium mb-1">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Religion */}
          <div>
            <label className="block font-medium mb-1">Religion</label>
            <input
              type="text"
              name="religion"
              value={formData.religion}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Blood Group */}
          <div>
            <label className="block font-medium mb-1">Blood Group</label>
            <input
              type="text"
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block font-medium mb-1">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            >
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>

          {/* Nationality */}
          <div>
            <label className="block font-medium mb-1">Nationality</label>
            <input
              type="text"
              name="nationality"
              value={formData.nationality}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Present Address */}
          <div>
            <label className="block font-medium mb-1">Present Address</label>
            <textarea
              name="presentAddress"
              value={formData.presentAddress}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Permanent Address */}
          <div>
            <label className="block font-medium mb-1">Permanent Address</label>
            <textarea
              name="permanentAddress"
              value={formData.permanentAddress}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Passing Year */}
          <div>
            <label className="block font-medium mb-1">Passing Year</label>
            <input
              type="text"
              name="passingYear"
              value={formData.passingYear}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Result */}
          <div>
            <label className="block font-medium mb-1">Result / GPA</label>
            <input
              type="text"
              name="result"
              value={formData.result}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Institution Name */}
          <div>
            <label className="block font-medium mb-1">Institution Name</label>
            <input
              type="text"
              name="institutionName"
              value={formData.institutionName}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Board */}
          <div>
            <label className="block font-medium mb-1">Board</label>
            <input
              type="text"
              name="board"
              value={formData.board}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Image */}
          <div>
            <label className="block font-medium mb-1">Upload Image</label>
            <input
              type="file"
              name="image"
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Submit */}
          <div className="col-span-1 md:col-span-2 text-center mt-4">
            <button
              type="submit"
              className="bg-[#1eb3a6] hover:bg-[#1eb3a6] text-white px-6 py-2 rounded"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdmissionForm;
