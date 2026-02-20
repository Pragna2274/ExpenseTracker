import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Props {
  data: { month: string; total: number }[];
}

export function MonthlyExpenseChart({ data }: Props) {
  return (
    <div className="h-52 rounded-lg border bg-background p-4">
      <h3 className="text-sm font-medium mb-2">Monthly Expenses</h3>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total" fill="#447aef" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}