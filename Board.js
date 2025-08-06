import React, { Component } from "react";
import Stage from "./Stage";
import Controls from "./Controls";

class Board extends Component {
  constructor(props) {
    super(props);
    this.state = {
      stages: [
        ["task 0", "task 1", "task 2", "task 3"], // Backlog
        ["task 4", "task 5", "task 6"],           // To Do
        ["task 7", "task 8"],                     // Ongoing
        ["task 9"]                                // Done
      ],
      selectedTask: null,
      selectedStage: null,
      newTaskName: ""
    };
  }

  handleTaskClick = (taskName) => {
    const { stages } = this.state;
    for (let stageIndex = 0; stageIndex < stages.length; stageIndex++) {
      if (stages[stageIndex].includes(taskName)) {
        this.setState({
          selectedTask: taskName,
          selectedStage: stageIndex
        });
        break;
      }
    }
  };

  handleNewTaskNameChange = (value) => {
    this.setState({ newTaskName: value });
  };

  handleCreateTask = () => {
    const { newTaskName, stages } = this.state;
    if (!newTaskName) return;

    const updatedStages = [...stages];
    updatedStages[0] = [...updatedStages[0], newTaskName];

    this.setState({
      stages: updatedStages,
      newTaskName: "",
      selectedTask: null,
      selectedStage: null
    });
  };

  handleMoveBack = () => {
    const { selectedTask, selectedStage, stages } = this.state;
    if (selectedStage === 0 || selectedTask == null) return;

    const updatedStages = [...stages];
    updatedStages[selectedStage] = updatedStages[selectedStage].filter(task => task !== selectedTask);
    updatedStages[selectedStage - 1] = [...updatedStages[selectedStage - 1], selectedTask];

    this.setState({
      stages: updatedStages,
      selectedStage: selectedStage - 1
    });
  };

  handleMoveForward = () => {
    const { selectedTask, selectedStage, stages } = this.state;
    if (selectedStage === stages.length - 1 || selectedTask == null) return;

    const updatedStages = [...stages];
    updatedStages[selectedStage] = updatedStages[selectedStage].filter(task => task !== selectedTask);
    updatedStages[selectedStage + 1] = [...updatedStages[selectedStage + 1], selectedTask];

    this.setState({
      stages: updatedStages,
      selectedStage: selectedStage + 1
    });
  };

  handleDelete = () => {
    const { selectedTask, selectedStage, stages } = this.state;
    if (selectedTask == null) return;

    const updatedStages = [...stages];
    updatedStages[selectedStage] = updatedStages[selectedStage].filter(task => task !== selectedTask);

    this.setState({
      stages: updatedStages,
      selectedTask: null,
      selectedStage: null
    });
  };

  render() {
    const { stages, selectedTask, selectedStage, newTaskName } = this.state;
    return (
      <div>
        <Controls
          newTaskName={newTaskName}
          selectedTask={selectedTask}
          isFirstStage={selectedStage === 0}
          isLastStage={selectedStage === stages.length - 1}
          onNewTaskNameChange={this.handleNewTaskNameChange}
          onCreateTask={this.handleCreateTask}
          onMoveBack={this.handleMoveBack}
          onMoveForward={this.handleMoveForward}
          onDelete={this.handleDelete}
        />
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {this.props.stages.map((name, index) => (
            <Stage
              key={index}
              stageName={name}
              stageId={index}
              tasks={stages[index]}
              onTaskClick={this.handleTaskClick}
            />
          ))}
        </div>
      </div>
    );
  }
}

export default Board;
