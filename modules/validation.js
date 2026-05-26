export function validateTaskInput(text) {

  if (text.trim() === "") {
    return "Task cannot be empty";
  }

  if (text.length > 100) {
    return "Task too long";
  }

  return "";
}