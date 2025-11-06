import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Task } from "@/types/task";
import { DollarSign, Clock, TrendingUp, Flag } from "lucide-react";

interface TaskDetailProps {
  task: Task | null;
  open: boolean;
  onClose: () => void;
}

const TaskDetail = ({ task, open, onClose }: TaskDetailProps) => {
  if (!task) return null;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-destructive text-destructive-foreground";
      case "Medium":
        return "bg-warning text-warning-foreground";
      case "Low":
        return "bg-accent text-accent-foreground";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-accent text-accent-foreground";
      case "In Progress":
        return "bg-primary text-primary-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">{task.title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="flex gap-2">
            <Badge className={getPriorityColor(task.priority)}>
              {task.priority}
            </Badge>
            <Badge className={getStatusColor(task.status)}>
              {task.status}
            </Badge>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
              <DollarSign className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Revenue</p>
                <p className="text-lg font-semibold">${task.revenue.toFixed(2)}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Time</p>
                <p className="text-lg font-semibold">{task.timeTaken}h</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 p-4 bg-primary/10 rounded-lg border-2 border-primary">
            <TrendingUp className="h-6 w-6 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Return on Investment</p>
              <p className="text-2xl font-bold text-primary">
                {isFinite(task.roi) ? task.roi.toFixed(2) : "N/A"}
              </p>
            </div>
          </div>
          
          {task.notes && (
            <div>
              <h4 className="font-semibold mb-2">Notes</h4>
              <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                {task.notes}
              </p>
            </div>
          )}
          
          <div className="text-xs text-muted-foreground">
            Created: {new Date(task.createdAt).toLocaleString()}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TaskDetail;
