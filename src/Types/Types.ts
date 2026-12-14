export type TaskStatus = "backlog" | "inProgress" | "pending" | "Done";

export type taskType = {
  title: string;
  status: TaskStatus;
  id: string;
  description: string;
};

export type columnType = {
  name: string;
  status: TaskStatus;
};

export type taskColumnProps = {
  name: string;
  column: TaskStatus;
  filteredTasks: taskType[];
  onAddTask: (title: string, status: TaskStatus) => void;
  funcOpen: (task: taskType) => void;
};

export type TaskCardProps = {
  Monotask: taskType;
  func: (task: taskType) => void;
};

export type TaskDetailsModalProps = {
  funcClose: () => void;
  title: string;
  onDeleteTask: (taskId: string) => void;
  taskId: string;
  description: string;
  setDescription: (value: string) => void;
  editCard: (taskId: string, description: string) => void;
};

export type NavItemTypes = {
  emoji: string;
  label: string;
  active?: boolean;
  muted?: boolean;
  to?: string;
};

export type UserTypes = {
  firstName?: string;
  lastName?: string;
  age?: number;
  birthDate?: string;
  email?: string;
  image?: string;
};

export type StoredUser = Omit<UserTypes, "email"> & {
  id: string;
  email: string;
  passwordHash: string;
  salt: string;
};

export type EditProfileModalProps = {
  formData: UserTypes | null;
  funcClose: () => void;
  setFormData: (e: UserTypes) => void;
  onSaved?: () => void;
};

export type sectionLabel = {
  children: string;
};
