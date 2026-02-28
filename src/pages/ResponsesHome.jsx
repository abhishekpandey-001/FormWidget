import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { getUserForms } from "../firebase/firestore";
import { AuthContext } from "../context/AuthContext";

const ResponsesHome = () => {
  const [forms, setForms] = useState([]);
  const { user } = useContext(AuthContext)

  useEffect(() => {
    const fetchForms = async () => {
      if (!user) return
      const list = await getUserForms(user.uid)
      setForms(list)
    };

    fetchForms();
  }, [user]);

  return (
    <div className="p-6 text-white">
      <h1 className="text-xl font-semibold mb-4">Your Forms</h1>

      {forms.length === 0 ? (
        <p className="text-sm text-[#8EB69B]">No forms created yet.</p>
      ) : (
        <div className="space-y-3">
          {forms.map((form) => (
            <Link
              key={form.id}
              to={`/formresponses/${form.id}`}
              className="block rounded-lg bg-[#163832] p-4 hover:bg-[#235347]"
            >
              {form.title || "Untitled Form"}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResponsesHome;