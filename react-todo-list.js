/**
 * React Todo List Custom Node
 * 
 * This is an example of a custom node built with React and ReactDOM.
 * It demonstrates:
 * - Using React to build the UI
 * - Managing component state
 * - Receiving and updating form data
 * - Proper cleanup on destroy
 * 
 * Requirements:
 * - React and ReactDOM must be available globally (window.React, window.ReactDOM)
 * 
 * Usage:
 * 1. Host this file on a web server
 * 2. Create a form schema with:
 *    {
 *      type: 'custom',
 *      customType: 'react-todo-list',
 *      codeUrl: 'https://your-domain.com/react-todo-list.js'
 *    }
 */

(function () {
  // Initialize global namespace if not exists
  window.__ERP_STUDIO_CUSTOM_NODES__ = window.__ERP_STUDIO_CUSTOM_NODES__ || {};

  // Register the custom node setup function
  window.__ERP_STUDIO_CUSTOM_NODES__['react-todo-list'] = function (options) {
    let root = null;
    let formData = options.data || {};

    // React component for the todo list
    const TodoListComponent = ({ data, onUpdate }) => {
      const [todos, setTodos] = React.useState(data.todos || []);
      const [inputValue, setInputValue] = React.useState('');

      // Add a new todo
      const handleAddTodo = () => {
        if (!inputValue.trim()) return;

        const newTodos = [
          ...todos,
          {
            id: Date.now(),
            text: inputValue,
            completed: false
          }
        ];

        setTodos(newTodos);
        setInputValue('');

        // Update form data
        const updatedData = { ...data, todos: newTodos };
        onUpdate(updatedData);
      };

      // Toggle todo completion
      const handleToggleTodo = (id) => {
        const newTodos = todos.map(todo =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );

        setTodos(newTodos);

        // Update form data
        const updatedData = { ...data, todos: newTodos };
        onUpdate(updatedData);
      };

      // Delete a todo
      const handleDeleteTodo = (id) => {
        const newTodos = todos.filter(todo => todo.id !== id);
        setTodos(newTodos);

        // Update form data
        const updatedData = { ...data, todos: newTodos };
        onUpdate(updatedData);
      };

      return React.createElement(
        'div',
        { style: { padding: '16px', background: '#f5f5f5', borderRadius: '8px' } },
        // Title
        React.createElement(
          'h3',
          { style: { margin: '0 0 16px 0', color: '#333' } },
          'Todo List'
        ),
        // Input section
        React.createElement(
          'div',
          { style: { display: 'flex', gap: '8px', marginBottom: '16px' } },
          React.createElement('input', {
            type: 'text',
            value: inputValue,
            onChange: (e) => setInputValue(e.target.value),
            onKeyPress: (e) => e.key === 'Enter' && handleAddTodo(),
            placeholder: 'Add a new todo...',
            style: {
              flex: 1,
              padding: '8px 12px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px'
            }
          }),
          React.createElement(
            'button',
            {
              onClick: handleAddTodo,
              style: {
                padding: '8px 16px',
                background: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px'
              }
            },
            'Add'
          )
        ),
        // Todo list
        React.createElement(
          'ul',
          { style: { listStyle: 'none', padding: 0, margin: 0 } },
          todos.map(todo =>
            React.createElement(
              'li',
              {
                key: todo.id,
                style: {
                  padding: '12px',
                  background: 'white',
                  marginBottom: '8px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }
              },
              // Checkbox
              React.createElement('input', {
                type: 'checkbox',
                checked: todo.completed,
                onChange: () => handleToggleTodo(todo.id),
                style: { cursor: 'pointer' }
              }),
              // Todo text
              React.createElement(
                'span',
                {
                  style: {
                    flex: 1,
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? '#999' : '#333'
                  }
                },
                todo.text
              ),
              // Delete button
              React.createElement(
                'button',
                {
                  onClick: () => handleDeleteTodo(todo.id),
                  style: {
                    padding: '4px 8px',
                    background: '#ef4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }
                },
                'Delete'
              )
            )
          )
        ),
        // Todo count
        React.createElement(
          'div',
          { style: { marginTop: '12px', fontSize: '12px', color: '#666' } },
          `Total: ${todos.length} | Completed: ${todos.filter(t => t.completed).length}`
        )
      );
    };

    return {
      /**
       * REQUIRED: Render the custom node UI into the provided container
       * @param {HTMLDivElement} container - The container element to render into
       */
      renderFn: function (container) {
        root = ReactDOM.createRoot(container);
        root.render(
          React.createElement(TodoListComponent, {
            data: formData,
            onUpdate: options.updateData
          })
        );
      },

      /**
       * REQUIRED: Update the custom node when form data changes externally
       * @param {Record<string, unknown>} data - The entire form data object
       */
      loadDataFn: function (data) {
        formData = data;
        if (root) {
          root.render(
            React.createElement(TodoListComponent, {
              data: formData,
              onUpdate: options.updateData
            })
          );
        }
      },

      /**
       * OPTIONAL: Read current data from the custom node
       * @returns {Record<string, unknown>} The current form data
       */
      readDataFn: function () {
        return formData;
      },

      /**
       * OPTIONAL: Called before form save - use for validation
       * @returns {Record<string, unknown>} The data to save
       */
      onSaveFn: function () {
        // Validate that at least one todo exists
        if (!formData.todos || formData.todos.length === 0) {
          throw new Error('Please add at least one todo');
        }
        return formData;
      },

      /**
       * OPTIONAL: Cleanup when the custom node is destroyed
       */
      onDestroyFn: function () {
        if (root) {
          root.unmount();
          root = null;
        }
      }
    };
  };
})();
