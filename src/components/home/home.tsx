import Layout from "@/layouts/layout";
import { useTasks } from "@/components/task/hook";
import { useDailyJournals } from "@/components/daily-task/hook";
import { useWeeklyReports } from "@/components/weekly-reports/hook";
import { useExceptions } from "@/components/exeptions/hook";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function Home() {
  const { tasks } = useTasks();
  const { journals } = useDailyJournals();
  const { reports } = useWeeklyReports();
  const { exceptions } = useExceptions();

  // -------------------------------
  // DATA PARA GRÁFICOS
  // -------------------------------

  const taskStats = [
    {
      name: "Pendientes",
      value: tasks.filter((t) => t.status.toLowerCase() === "pendiente").length,
    },
    {
      name: "Completadas",
      value: tasks.filter((t) => t.status.toLowerCase() === "completada").length,
    },
  ];


  const journalData = journals.map((j) => ({
    date: j.date,
    rating: j.rating,
  }));

  const weeklyData = reports.map((r) => ({
    week: r.week_start,
    completion: r.completion_rate,
  }));

  const COLORS = ["#0ea5e9", "#22c55e", "#e11d48", "#6366f1"];

  // -------------------------------

  return (
    <Layout>
      <div className="p-6">

        {/* TITULO */}
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

        {/* TARJETAS RESUMEN */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">

          {/* TOTAL TAREAS */}
          <Card className="shadow-md rounded-2xl">
            <CardHeader>
              <CardTitle>Total Tareas</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{tasks.length}</p>
            </CardContent>
          </Card>

          {/* DIARIOS */}
          <Card className="shadow-md rounded-2xl">
            <CardHeader>
              <CardTitle>Diarios</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{journals.length}</p>
            </CardContent>
          </Card>

          {/* REPORTES SEMANALES */}
          <Card className="shadow-md rounded-2xl">
            <CardHeader>
              <CardTitle>Reportes Semanales</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{reports.length}</p>
            </CardContent>
          </Card>

          {/* EXCEPCIONES */}
          <Card className="shadow-md rounded-2xl">
            <CardHeader>
              <CardTitle>Excepciones</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">{exceptions.length}</p>
            </CardContent>
          </Card>
        </div>

        {/* GRAFICOS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* PIE CHART TAREAS */}
          <Card className="shadow-md rounded-2xl">
            <CardHeader>
              <CardTitle>Estado de Tareas</CardTitle>
            </CardHeader>

            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={taskStats}
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    dataKey="value"
                    label
                  >
                    {taskStats.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </CardContent>

            {/* FOOTER */}
            <div className="flex items-center justify-around p-4 border-t">
              {taskStats.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  {/* Cuadro de color */}
                  <span
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: COLORS[index] }}
                  ></span>

                  {/* Etiqueta */}
                  <span className="text-sm font-medium">
                    {item.name}: {item.value}
                  </span>
                </div>
              ))}
            </div>
          </Card>



          {/* LINE CHART DIARIOS */}
          <Card className="shadow-md rounded-2xl">
            <CardHeader>
              <CardTitle>Ratings Diarios</CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={journalData}>
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="rating"
                    stroke="#0ea5e9"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* BAR CHART SEMANAL */}
          <Card className="shadow-md rounded-2xl">
            <CardHeader>
              <CardTitle>Rating Semanal</CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="completion" fill="#22c55e" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

        </div>
      </div>
    </Layout>
  );
}
