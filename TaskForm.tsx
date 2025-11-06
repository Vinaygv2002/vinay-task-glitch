import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Task, TaskFormData, TaskPriority, TaskStatus } from "@/types/task";
import { calculateROI } from "@/utils/taskUtils";

interface TaskFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  editingTask?: Task | null;
}

const TaskForm = ({ open, onClose, onSave, editingTask }: TaskFormProps) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: "",
    revenue: "",
    timeTaken: "",
    notes: "",
    priority: "Medium",
    status: "To Do",
  });

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        revenue: editingTask.revenue.toString(),
        timeTaken: editingTask.timeTaken.toString(),
        notes: editingTask.notes,
        priority: editingTask.priority,
        status: editingTask.status,
      });
    } else {
      setFormData({
        title: "",
        revenue: "",
        timeTaken: "",
        notes: "",
        priority: "Medium",
        status: "To Do",
      });
    }
  }, [editingTask, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const revenue = parseFloat(formData.revenue) || 0;
    const timeTaken = parseFloat(formData.timeTaken) || 0;
    
    const task: Task = {
      id: editingTask?.id || Date.now().toString(),
      title: formData.title,
      revenue,
      timeTaken,
      roi: calculateROI(revenue, timeTaken),
      notes: formData.notes,
      priority: formData.priority,
      status: formData.status,
      createdAt: editingTask?.createdAt || Date.now(),
    };
    
    onSave(task);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{editingTask ? "Edit Task" : "Add New Task"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Task Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              placeholder="Enter task title"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="revenue">Revenue ($) *</Label>
              <Input
                id="revenue"
                type="number"
                step="0.01"
                value={formData.revenue}
                onChange={(e) => setFormData({ ...formData, revenue: e.target.value })}
                required
                placeholder="0.00"
              />
            </div>
            <div>
              <Label htmlFor="timeTaken">Time (hours) *</Label>
              <Input
                id="timeTaken"
                type="number"
                step="0.1"
                value={formData.timeTaken}
                onChange={(e) => setFormData({ ...formData, timeTaken: e.target.value })}
                required
                placeholder="0.0"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="priority">Priority</Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData({ ...formData, priority: value as TaskPriority })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value as TaskStatus })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="To Do">To Do</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Additional notes about this task..."
              rows={3}
            />
          </div>
          
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {editingTask ? "Update Task" : "Add Task"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TaskForm;
