import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TrendingUp, Target, Award } from "lucide-react";

interface SummaryMetricsProps {
  totalRevenue: number;
  efficiency: string;
  avgROI: string;
  grade: string;
}

const SummaryMetrics = ({ totalRevenue, efficiency, avgROI, grade }: SummaryMetricsProps) => {
  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A": return "text-accent";
      case "B": return "text-primary";
      case "C": return "text-warning";
      default: return "text-destructive";
    }
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${totalRevenue.toFixed(2)}</div>
          <p className="text-xs text-muted-foreground">Across all tasks</p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Efficiency</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{efficiency}%</div>
          <p className="text-xs text-muted-foreground">Task completion rate</p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Average ROI</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{avgROI}</div>
          <p className="text-xs text-muted-foreground">Per task average</p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Performance Grade</CardTitle>
          <Award className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${getGradeColor(grade)}`}>{grade}</div>
          <p className="text-xs text-muted-foreground">Overall rating</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SummaryMetrics;
