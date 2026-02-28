import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getFormResponses } from "../firebase/firestore";

const FormResponses = () => {
  const { formId } = useParams();
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResponses = async () => {
      if (!formId) return;

      try {
        const data = await getFormResponses(formId);
        setResponses(data);
      } catch (err) {
        console.error("Failed to fetch responses:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchResponses();
  }, [formId]);

  if (loading) {
    return <p className="text-sm text-[#235347]">Loading responses...</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#051F20]">
          Form Responses
        </h1>
        <p className="text-sm text-[#235347]">
          Real user submissions from your embedded form
        </p>
      </div>

      {responses.length === 0 ? (
        <div className="rounded-2xl bg-white p-6 text-sm text-[#235347] shadow">
          No responses yet.
        </div>
      ) : (
        <div className="space-y-3">
          {responses.map((r, idx) => (
            <div
              key={r.id}
              className="rounded-xl bg-white p-4 shadow"
            >
              <p className="text-xs text-gray-400">
                Submitted:{" "}
                {r.createdAt?.toDate().toLocaleString() || "—"}
              </p>

              <div className="mt-2 space-y-1">
                {Object.entries(r.values || {}).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between border-b last:border-b-0 py-1 text-sm"
                  >
                    <span className="text-[#235347]">Field {key}</span>
                    <span className="font-medium text-[#051F20]">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FormResponses;