import { useState } from "react";

export default function Form() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    gender: "",
    subject: [],
    resume: null,
    url: "",
    choice: "",
    about: "",
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    if (type === "file") {
      setFormData({ ...formData, resume: e.target.files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubject = (e) => {
    const { value, checked } = e.target;

    let updated = [...formData.subject];
    if (checked) updated.push(value);
    else updated = updated.filter((s) => s !== value);

    setFormData({ ...formData, subject: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Data:", formData);
    alert("Form Submitted! Check console.");
  };

  const resetForm = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      contact: "",
      gender: "",
      subject: [],
      resume: null,
      url: "",
      choice: "",
      about: "",
    });
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white shadow-lg rounded-xl p-8 border">
      <h2 className="text-center text-2xl font-semibold text-green-700 mb-6">
        Form in React
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block font-medium mb-1 flex">First Name<p className="text-red-500">*</p></label>
          <input
            type="text"
            name="firstName"
            placeholder="Enter First Name"
            value={formData.firstName}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-green-300"
          />
        </div>

        <div>
          <label className="block font-medium mb-1 flex">Last Name<p className="text-red-500">*</p></label>
          <input
            type="text"
            name="lastName"
            placeholder="Enter Last Name"
            value={formData.lastName}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-green-300"
          />
        </div>

        <div>
          <label className="block font-medium mb-1 flex">Enter Email<p className="text-red-500">*</p></label>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-green-300"
          />
        </div>

        <div>
          <label className="block font-medium mb-1 flex">Contact<p className="text-red-500">*</p></label>
          <input
            type="number"
            name="contact"
            placeholder="Enter Mobile number"
            value={formData.contact}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-green-300"
          />
        </div>

        <div>
          <label className="block font-medium mb-1 flex">Gender<p className="text-red-500">*</p></label>
          <div className="flex items-center gap-6">
            {["Male", "Female", "Other"].map((g) => (
              <label key={g} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  onChange={handleChange}
                  className="w-4 h-4"
                />
                {g}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block font-medium mb-1 flex">Your Best Subject<p className="text-red-500">*</p></label>
          <div className="flex items-center gap-6">
            {["English", "Maths", "Physics"].map((sub) => (
              <label key={sub} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  value={sub}
                  onChange={handleSubject}
                  className="w-4 h-4"
                />
                {sub}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block font-medium mb-1 flex">Upload Resume<p className="text-red-500">*</p></label>
          <input
            type="file"
            name="resume"
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label className="block font-medium mb-1 flex">Enter URL<p className="text-red-500">*</p></label>
          <input
            type="url"
            name="url"
            placeholder="Enter your URL"
            value={formData.url}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label className="block font-medium mb-1 flex">Select your choice<p className="text-red-500">*</p></label>
          <select
            name="choice"
            value={formData.choice}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
          >
            <option>Select your Ans</option>
            <option value="A">Option A</option>
            <option value="B">Option B</option>
            <option value="C">Option C</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-1">About</label>
          <textarea
            name="about"
            value={formData.about}
            onChange={handleChange}
            rows="4"
            placeholder="About yourself"
            className="w-full border rounded-md px-3 py-2"
          ></textarea>
        </div>

        <div className="flex justify-between pt-4">
          <button
            type="button"
            onClick={resetForm}
            className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600"
          >
            Reset
          </button>

          <button
            type="submit"
            className="bg-green-700 text-white px-6 py-2 rounded-md hover:bg-green-800"
          >
            Submit
          </button>
        </div>

      </form>
    </div>
  );
}
