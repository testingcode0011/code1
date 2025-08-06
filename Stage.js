import Task from "./Task";

const Stage = ({ stageId, tasks, onTaskClick }) => {
  return (
    <div data-testid={`stage-${stageId}`}>
      {tasks.map((task) => (
        <Task
          key={task}
          name={task}
          onClick={() => onTaskClick(task)}
        />
      ))}
    </div>
  );
};

export default Stage;
