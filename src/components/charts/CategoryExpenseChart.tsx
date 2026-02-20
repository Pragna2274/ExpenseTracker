import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";

interface Props {
  data: { category: string; total: number }[];
}

const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#14b8a6"];

export function CategoryExpenseChart({ data }: Props) {
  return (
    <div className="h-[420px] rounded-lg border bg-background p-6">
      <h3 className="text-sm font-medium mb-2">Spending by Category</h3>

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
     <Pie
  data={data}
  dataKey="total"
  nameKey="category"
  outerRadius={140}
  label={({ name, value }) => `${name}: ₹${value}`}
>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}