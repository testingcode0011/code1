const Task = ({ name, onClick }) => {
  return (
    <div
      data-testid={`task-${name}`}
      onClick={onClick}
    >
      {name}
    </div>
  );
};

export default Task;
