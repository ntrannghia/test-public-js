# Custom Node Examples

This directory contains example custom node implementations for testing and integration purposes.

## Files

### 1. `vanilla-color-picker.js`
A simple color picker built with vanilla JavaScript.

**Features:**
- Color input with real-time preview
- Form data integration
- Validation on save

**Setup:**
```javascript
{
  type: 'custom',
  customType: 'vanilla-color-picker',
  codeUrl: 'https://your-domain.com/vanilla-color-picker.js'
}
```

**Form Data Structure:**
```javascript
{
  selectedColor: '#3b82f6'
}
```

---

### 2. `react-todo-list.js`
A todo list application built with React and ReactDOM.

**Features:**
- Add, complete, and delete todos
- Real-time form data updates
- Validation (requires at least one todo)
- Proper React cleanup on destroy

**Requirements:**
- React and ReactDOM must be available globally (`window.React`, `window.ReactDOM`)

**Setup:**
```javascript
{
  type: 'custom',
  customType: 'react-todo-list',
  codeUrl: 'https://your-domain.com/react-todo-list.js'
}
```

**Form Data Structure:**
```javascript
{
  todos: [
    { id: 1234567890, text: 'Buy groceries', completed: false },
    { id: 1234567891, text: 'Write documentation', completed: true }
  ]
}
```

---

### 3. `vue3-counter.js`
A counter application built with Vue 3.

**Features:**
- Increment, decrement, and reset counter
- Track total increments and decrements
- Reactive state management
- Validation on save

**Requirements:**
- Vue 3 must be available globally (`window.Vue`)

**Setup:**
```javascript
{
  type: 'custom',
  customType: 'vue3-counter',
  codeUrl: 'https://your-domain.com/vue3-counter.js'
}
```

**Form Data Structure:**
```javascript
{
  count: 5,
  totalIncrements: 8,
  totalDecrements: 3
}
```

---

## How to Use These Examples

### 1. Host the Files
Upload these `.js` files to a web server or CDN. They need to be accessible via HTTP/HTTPS.

### 2. Create a Form Schema
Create a form that includes a custom node with the appropriate `codeUrl`:

```json
{
  "nodes": [
    {
      "id": "color-picker-1",
      "type": "custom",
      "customType": "vanilla-color-picker",
      "codeUrl": "https://your-domain.com/vanilla-color-picker.js"
    }
  ]
}
```

### 3. Test the Integration
1. Load the form in the ERP Studio
2. The custom node should load and render
3. Interact with the component
4. Verify that form data updates correctly
5. Save the form and check that data persists

---

## Testing Checklist

- [ ] Script loads without errors
- [ ] Component renders correctly
- [ ] Can interact with the component
- [ ] Form data updates when component changes
- [ ] Component updates when form data changes externally
- [ ] Validation works (if implemented)
- [ ] Cleanup works when navigating away
- [ ] No memory leaks

---

## Development Tips

### Local Testing
For local development, you can:

1. **Use a simple HTTP server:**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js
   npx http-server
   ```

2. **Update the form schema to use localhost:**
   ```javascript
   codeUrl: 'http://localhost:8000/vanilla-color-picker.js'
   ```

### Debugging
- Open browser DevTools (F12)
- Check the Console tab for errors
- Use `console.log()` in your custom node code
- Check the Network tab to verify the script loads

### Common Issues

**Script doesn't load:**
- Check CORS headers on your server
- Verify the URL is correct
- Check browser console for network errors

**Component doesn't render:**
- Verify the setup function is registered correctly
- Check that `renderFn` is called
- Look for errors in the browser console

**Data doesn't update:**
- Verify `options.updateData()` is called with the correct data
- Check that the form data structure matches expectations
- Use `readDataFn()` to debug current state

---

## Creating Your Own Custom Node

Use these examples as templates. Key points:

1. **Register globally:**
   ```javascript
   window.__ERP_STUDIO_CUSTOM_NODES__['your-name'] = function(options) { ... }
   ```

2. **Implement required methods:**
   - `renderFn(container)` - Render UI
   - `loadDataFn(data)` - Update when form data changes

3. **Implement optional methods:**
   - `readDataFn()` - Return current data
   - `onSaveFn()` - Validate before save
   - `onDestroyFn()` - Cleanup

4. **Update form data:**
   ```javascript
   options.updateData({ ...formData, updatedField: newValue })
   ```

5. **Handle errors:**
   - Throw errors in `onSaveFn()` to prevent save
   - Log errors to console for debugging
