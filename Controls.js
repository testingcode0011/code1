import React, { Component } from "react";

class Controls extends Component {
  render() {
    const {
      newTaskName,
      selectedTask,
      isFirstStage,
      isLastStage,
      onNewTaskNameChange,
      onCreateTask,
      onMoveBack,
      onMoveForward,
      onDelete
    } = this.props;

    return (
      <div>
        <input
          data-testid="new-task-name-input"
          value={newTaskName}
          onChange={(e) => onNewTaskNameChange(e.target.value)}
          placeholder="Enter task name"
        />
        <button
          data-testid="create-task-btn"
          onClick={onCreateTask}
          disabled={!newTaskName}
        >
          Add card
        </button>
        <input
          data-testid="selected-task-field"
          value={selectedTask || ""}
          placeholder="Selected task name"
          readOnly
        />
        <button
          data-testid="move-back-btn"
          onClick={onMoveBack}
          disabled={selectedTask == null || isFirstStage}
        >
          Move Back
        </button>
        <button
          data-testid="move-forward-btn"
          onClick={onMoveForward}
          disabled={selectedTask == null || isLastStage}
        >
          Move Forward
        </button>
        <button
          data-testid="delete-btn"
          onClick={onDelete}
          disabled={selectedTask == null}
        >
          Delete
        </button>
      </div>
    );
  }
}

export default Controls;
