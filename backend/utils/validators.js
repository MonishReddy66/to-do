const validateTodo = (data) => {
  const errors = [];

  if (!data.title || typeof data.title !== 'string' || data.title.trim() === '') {
    errors.push('Title cannot be empty');
  }

  if (data.priority && !['Low', 'Medium', 'High'].includes(data.priority)) {
    errors.push('Priority must be Low, Medium, or High');
  }

  return errors;
};

module.exports = {
  validateTodo
};
