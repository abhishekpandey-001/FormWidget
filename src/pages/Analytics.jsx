import { getUserForms, getTotalResponsesForUserForms } from "../firebase/firestore";
import { AuthContext } from "../context/AuthContext";
import { useContext, useEffect, useState } from "react";

///Installing and imports for chhart.js

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);



const StatCard = ({ label, value, sub }) => (
  <div className="rounded-2xl bg-[#0B2B26] p-5 text-[#DAF1DE] shadow-xl transition hover:bg-[#163832]">
    <p className="text-sm text-[#8EB69B]">{label}</p>
    <p className="mt-2 text-2xl font-semibold">{value}</p>
    {sub && <p className="mt-1 text-xs text-white/60">{sub}</p>}
  </div>
);

const Analytics = () => {

  const { user } = useContext(AuthContext);

  const [totalForms, setTotalForms] = useState(0);
  const [totalResponses, setTotalResponses] = useState(0);

  useEffect(() => {
    if (!user) return;

    const loadAnalytics = async () => {
      const forms = await getUserForms(user.uid);
      setTotalForms(forms.length);

      const formIds = forms.map((f) => f.id);
      const responsesCount = await getTotalResponsesForUserForms(formIds);
      setTotalResponses(responsesCount);
    };

    loadAnalytics();
  }, [user]);


  //logic and code for showing the chart

  const pieData = {
    labels: ["Total Forms", "Total Responses"],
    datasets: [
      {
        data: [totalForms, totalResponses],
        backgroundColor: ["#0B2B26", "#8EB69B"],
        borderWidth: 1,
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };


  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#051F20]">Analytics</h1>
        <p className="text-sm text-[#235347]">
          Basic insights for your forms (MVP)
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Forms Created" value={totalForms} />
        <StatCard label="Total Responses" value={totalResponses} />
        <StatCard label="Analytics Status" value="Collecting" sub="More insights coming soon" />
      </div>

      {/* Chart Placeholder */}
      <div className="rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="mb-6 text-lg font-semibold text-[#051F20]">
          Forms vs Responses Distribution
        </h2>

        <div className="flex h-72 items-center justify-center rounded-xl border border-[#E5E7EB]">
          <div className="w-72 h-72 mt-3">
            <Pie data={pieData} options={pieOptions} />
          </div>
        </div>


      </div>
    </div>
  );
};

export default Analytics;