import { Link } from "react-router-dom";
import { getUserForms, deleteForm, getTotalResponsesForUserForms } from "../firebase/firestore";
import { AuthContext } from "../context/AuthContext";
import { useContext, useEffect, useState } from "react";
import ConfirmPopup from "../components/ConfirmPopup";

const Dashboard = () => {

  //adding states for popup on deletion of the form

  const [popup, setPopup] = useState(false);
  const [selectedFormId, setSelectedFormId] = useState(null);

  const [formDataDetails, setFormDataDetails] = useState([])
  const [totalResponses, setTotalResponses] = useState(0);

  //fetching the user id before proceeding further wiith the form details on the dashboard
  const { user } = useContext(AuthContext)

  //Logic for getting formsdata to be displayed on the dashboard
  const getTotalFormsData = async () => {
    if (!user) return alert("Use is not logged in")
    const formDetails = await getUserForms(user.uid);

    // Sort by createdAt so it will give us newest first responses
    const sortedForms = formDetails.sort(
      (a, b) => b.createdAt?.seconds - a.createdAt?.seconds
    );

    setFormDataDetails(sortedForms);

    //logic for geting responses as well
    const formIds = formDetails.map(f => f.id);
    const responsesCount = await getTotalResponsesForUserForms(formIds);
    setTotalResponses(responsesCount);
  }

  useEffect(() => {
    getTotalFormsData()
  }, [user])


  ///Logic for deleting a form

  const handleDelete = (formId) => {
    setSelectedFormId(formId); // store the ID of the form to delete
    setPopup(true);             // open the popup
  };


  //Showing the stats of our form data and their details

  const StatCard = ({ label, value }) => (
    <div className="rounded-2xl bg-[#0B2B26] p-5 text-[#DAF1DE] shadow-xl transition hover:bg-[#163832] hover:scale-105">
      <p className="text-sm text-[#8EB69B]">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );

  return (
    <div className="space-y-6">

      {/* logic for implementing popup on delete trigger */}

      {popup ? (
        <ConfirmPopup
          message="Are you sure you want to delete this form?"
          onConfirm={async () => {
            try {
              await deleteForm(selectedFormId);
              setFormDataDetails(prev =>
                prev.filter(f => f.id !== selectedFormId)
              );
            } catch (err) {
              console.error("Delete failed:", err);
              alert("Failed to delete form");
            } finally {
              setPopup(false);
              setSelectedFormId(null);
            }
          }}
          onClose={() => {
            setPopup(false);
            setSelectedFormId(null);
          }}
        />
      ) : null}












      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#051F20]">
          Dashboard
        </h1>
        <p className="text-sm text-[#235347]">
          Overview of your forms and recent activity
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Forms" value={formDataDetails.length} />
        <StatCard label="Recent Form" value={formDataDetails[0]?.title || "0"} />
        <StatCard label="Responses" value={totalResponses} />
      </div>

      {/* Recent Forms */}
      <div className="rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#051F20]">
            Recent Forms
          </h2>
          <Link
            to="/createform"
            className="rounded-lg bg-[#235347] px-3 py-1.5 text-sm font-medium text-[#DAF1DE] transition hover:bg-[#163832]"
          >
            + New Form
          </Link>
        </div>

        <div className="divide-y">
          {formDataDetails.map((form) => (
            <div
              key={form.id}
              className="flex items-center justify-between py-3"
            >
              <div>
                <p className="font-medium text-[#051F20]">{form.title}</p>
                <p className="text-sm text-[#235347]">
                  {form.description}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleDelete(form.id)}
                  className="rounded-md bg-red-500/20 px-3 py-1 text-xs font-medium text-red-400 hover:bg-red-500/30"
                >
                  Delete
                </button>
                <Link
                  to={`/formresponses/${form.id}`}
                  className="rounded-md border border-[#8EB69B] px-3 py-1 text-xs font-medium text-[#235347] hover:bg-[#8EB69B]/20"
                >
                  Responses
                </Link>

                <Link
                  to={`/embed/${form.id}`}
                  className="inline-flex items-center gap-1 rounded-md bg-[#163832] px-3 py-1.5 text-xs font-medium text-[#8EB69B] transition hover:bg-[#235347] hover:text-[#DAF1DE]"
                >
                  Embed
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;