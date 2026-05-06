<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DOJ Case Portal</title>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100">
  <div id="root"></div>

  <script type="text/babel">
    const { useState, useEffect } = React;

    function DOJPortal() {
      const [cases, setCases] = useState([]);
      const [expandedCaseId, setExpandedCaseId] = useState(null);
      const [reportData, setReportData] = useState({
        clientName: "",
        badgeNumber: "",
        officerStory: "",
        charges: "",
        clientStory: "",
        finalCharges: "",
      });

      useEffect(() => {
        const savedCases = localStorage.getItem("doj_cases");
        if (savedCases) setCases(JSON.parse(savedCases));
      }, []);

      useEffect(() => {
        localStorage.setItem("doj_cases", JSON.stringify(cases));
      }, [cases]);

      const handleSubmitReport = () => {
        const values = Object.values(reportData);
        if (values.some((v) => !v)) return;

        const newCase = {
          id: Date.now(),
          ...reportData,
        };

        setCases([...cases, newCase]);
        setReportData({
          clientName: "",
          badgeNumber: "",
          officerStory: "",
          charges: "",
          clientStory: "",
          finalCharges: "",
        });
      };

      const toggleCase = (id) => {
        setExpandedCaseId(expandedCaseId === id ? null : id);
      };

      return (
        <div className="min-h-screen p-6">
          <h1 className="text-3xl font-bold mb-6">DOJ Case Portal</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow space-y-4">
              <h2 className="text-xl font-semibold">Submit Case Report</h2>

              {Object.keys(reportData).map((field) => (
                field.includes("Story") || field.includes("Charges") ? (
                  <textarea
                    key={field}
                    placeholder={field.replace(/([A-Z])/g, ' $1').toUpperCase()}
                    value={reportData[field]}
                    onChange={(e) =>
                      setReportData({ ...reportData, [field]: e.target.value })
                    }
                    className="w-full p-2 border rounded"
                  />
                ) : (
                  <input
                    key={field}
                    placeholder={field.replace(/([A-Z])/g, ' $1').toUpperCase()}
                    value={reportData[field]}
                    onChange={(e) =>
                      setReportData({ ...reportData, [field]: e.target.value })
                    }
                    className="w-full p-2 border rounded"
                  />
                )
              ))}

              <button
                onClick={handleSubmitReport}
                className="w-full bg-black text-white py-2 rounded-xl"
              >
                Submit Case
              </button>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h2 className="text-xl font-semibold mb-4">CASES</h2>
              <div className="space-y-4 max-h-[500px] overflow-y-auto">
                {cases.map((c) => (
                  <div key={c.id} className="border p-4 rounded-xl">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-bold">{c.clientName}</p>
                        <p className="text-sm text-gray-500">
                          Badge #{c.badgeNumber}
                        </p>
                      </div>
                      <button
                        onClick={() => toggleCase(c.id)}
                        className="text-sm bg-gray-200 px-3 py-1 rounded"
                      >
                        {expandedCaseId === c.id ? "Hide" : "View"}
                      </button>
                    </div>

                    {expandedCaseId === c.id && (
                      <div className="mt-4 space-y-2 text-sm">
                        <p><strong>OFFICER STORY:</strong> {c.officerStory}</p>
                        <p><strong>CHARGES:</strong> {c.charges}</p>
                        <p><strong>CLIENT STORY:</strong> {c.clientStory}</p>
                        <p><strong>FINAL CHARGES:</strong> {c.finalCharges}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    ReactDOM.createRoot(document.getElementById("root")).render(<DOJPortal />);
  </script>
</body>
</html>