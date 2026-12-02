const tasks = [
  "Create Home Page",
  "Create Products Page",
  "Create Product Detail Page",
  "Create About Page",
  "Create Contact Page",
  "Implement Comments and Rating",
  "Implement Error Handling",
];

export default function TasksPage() {
  return (
    <section>
      <h1 className="mb-6 text-4xl font-bold">Project Tasks</h1>

      <div className="space-y-3">
        {tasks.map((task) => (
          <label
            key={task}
            className="flex items-center gap-3 rounded-xl bg-slate-800 p-4 text-white"
          >
            <input type="checkbox" />
            {task}
          </label>
        ))}
      </div>
    </section>
  );
}
