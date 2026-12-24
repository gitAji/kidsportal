import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrophy, faLock } from "@fortawesome/free-solid-svg-icons";

const TaskCard = ({ grade, subject, level, task, isUnlocked }) => {
  // Destructure task safely with a default empty object in case 'task' is undefined
  const { taskId, taskName, type, status } = task || {};

  const getCardColors = () => {
    if (!isUnlocked) {
      return "bg-gray-400";
    }
    // Check if status is explicitly 'completed' before applying green
    if (status === "completed") {
      return "bg-green-500";
    }
    switch (type) {
      case "lesson":
        return "bg-blue-500";
      case "quiz":
        return "bg-cyan-500";
      case "exam":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const cardClasses = `
    p-6
    rounded-lg
    shadow-lg
    text-center
    relative
    text-white
    ${getCardColors()}
  `;

  const content = (
    <>
      {/* Use optional chaining for taskName to prevent errors if taskName is undefined */}
      <h3 className="text-xl font-bold mb-2">{taskName || "Unknown Task"}</h3>
      <p className="mb-2">{type || "Unknown Type"}</p>
      <p className="text-sm font-light capitalize">
        {/* Safely call .replace() on status, providing a fallback string if status is undefined */}
        Status: {status?.replace(/_/g, " ") || "Unknown Status"}
      </p>
      {status === "completed" && (
        <div className="absolute top-2 right-2 text-yellow-400">
          <FontAwesomeIcon icon={faTrophy} size="2x" />
        </div>
      )}
      {!isUnlocked && (
        <div className="absolute bottom-2 right-2">
          <FontAwesomeIcon icon={faLock} size="2x" />
        </div>
      )}
    </>
  );

  if (!task || !taskId) {
    // Fallback or error handling if essential task data is missing
    console.error("TaskCard received incomplete or undefined task data:", task);
    return (
      <div className="p-4 bg-red-100 text-red-700 rounded-md">
        Error: Task data missing.
      </div>
    );
  }

  return <div className={cardClasses}>{content}</div>;
};

export default TaskCard;
