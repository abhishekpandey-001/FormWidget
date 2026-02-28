import { useContext, useState } from "react";
import { saveForm } from "../firebase/firestore";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


const FIELD_TYPES = [
  { label: "Text", value: "text" },
  { label: "Email", value: "email" },
  { label: "Textarea", value: "textarea" },
  { label: "Number", value: "number" },
];


const CreateForm = () => {
  const [title, setTitle] = useState("Contact Form");
  const [description, setDescription] = useState("Get in touch with us");
  const [fields, setFields] = useState([
    { id: 1, label: "Name", type: "text" },
    { id: 2, label: "Email", type: "email" },
  ]);

  const navigate = useNavigate();

  const addField = () => {
    setFields((prev) => [
      ...prev,
      { id: Date.now(), label: "New Field", type: "text" },
    ]);
  };

  const updateField = (id, key, value) => {
    setFields((prev) =>
      prev.map((f) => (f.id === id ? { ...f, [key]: value } : f))
    );
  };

  const removeField = (id) => {
    setFields((prev) => prev.filter((f) => f.id !== id));
  };

  //Handling form submision logic by the user by sending form details to the function created at firestore.js ---->>>

  //Filtering the user id from authcontext
  const { user } = useContext(AuthContext);

  const handleFormSubmission = async () => {
    if (!user) return alert("User not logged in");
    const formData = { title, description, fields };
    const formId = await saveForm(user.uid, formData);

    //navigating the form id to EmbedCode.jsx component
    navigate(`/embed/${formId}`);

  }

  return (
    <div className="min-h-screen bg-[#DAF1DE] p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#051F20]">
          Create a new form
        </h1>
        <p className="text-sm text-[#235347]">
          Build your form and embed it anywhere
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Builder Panel */}
        <div className="rounded-2xl bg-[#0B2B26] p-6 text-[#DAF1DE] shadow-xl">
          <h2 className="mb-4 text-lg font-medium">Form Builder</h2>

          <div className="mb-4 space-y-3">
            <div>
              <label className="mb-1 block text-sm">Form Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#051F20] px-3 py-2 text-[#DAF1DE] focus:outline-none focus:ring-2 focus:ring-[#8EB69B]/50"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm">Description</label>
              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#051F20] px-3 py-2 text-[#DAF1DE] focus:outline-none focus:ring-2 focus:ring-[#8EB69B]/50"
              />
            </div>
          </div>

          <div className="mb-4 space-y-3">
            <h3 className="text-sm font-medium text-[#8EB69B]">Fields</h3>

            {fields.map((field) => (
              <div
                key={field.id}
                className="flex items-center gap-2 rounded-lg bg-[#051F20] p-2"
              >
                <input
                  value={field.label}
                  onChange={(e) =>
                    updateField(field.id, "label", e.target.value)
                  }
                  className="flex-1 rounded-md bg-transparent px-2 py-1 text-sm text-[#DAF1DE] outline-none"
                />

                <select
                  value={field.type}
                  onChange={(e) =>
                    updateField(field.id, "type", e.target.value)
                  }
                  className="rounded-md bg-[#163832] px-2 py-1 text-sm text-[#DAF1DE] outline-none"
                >
                  {FIELD_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => removeField(field.id)}
                  className="rounded-md bg-[#163832] px-2 py-1 text-xs text-[#DAF1DE] hover:opacity-80"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={addField}
            className="mt-2 w-full rounded-lg bg-[#235347] py-2 text-sm font-medium text-[#DAF1DE] transition hover:bg-[#163832]"
          >
            + Add field
          </button>
        </div>

        {/* Preview Panel */}
        <div className="rounded-2xl bg-white p-6 shadow-xl">
          <h2 className="mb-1 text-lg font-semibold text-[#051F20]">
            Live Preview
          </h2>
          <p className="mb-4 text-sm text-[#235347]">{description}</p>

          <div className="space-y-3">
            {fields.map((field) => (
              <div key={field.id}>
                <label className="mb-1 block text-sm text-[#051F20]">
                  {field.label}
                </label>

                {field.type === "textarea" ? (
                  <textarea className="w-full rounded-lg border border-[#8EB69B]/40 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#8EB69B]/40" />
                ) : (
                  <input
                    type={field.type}
                    className="w-full rounded-lg border border-[#8EB69B]/40 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#8EB69B]/40"
                  />
                )}
              </div>
            ))}
          </div>

          <button className="mt-4 w-full rounded-lg bg-[#8EB69B] py-2 font-medium text-[#051F20] cursor-pointer"
            onClick={handleFormSubmission}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateForm;