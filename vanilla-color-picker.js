/**
 * Vanilla JavaScript Color Picker Custom Node
 * 
 * This is a simple example of a custom node built with vanilla JavaScript.
 * It demonstrates:
 * - Rendering a color picker input
 * - Receiving and updating form data
 * - Handling lifecycle methods
 * 
 * Usage:
 * 1. Host this file on a web server
 * 2. Create a form schema with:
 *    {
 *      type: 'custom',
 *      customType: 'vanilla-color-picker',
 *      codeUrl: 'https://your-domain.com/vanilla-color-picker.js'
 *    }
 */

(function () {
  // Initialize global namespace if not exists
  window.__ERP_STUDIO_CUSTOM_NODES__ = window.__ERP_STUDIO_CUSTOM_NODES__ || {};

  // Register the custom node setup function
  window.__ERP_STUDIO_CUSTOM_NODES__['vanilla-color-picker'] = function (options) {
    // Store form data and container reference
    let formData = options.data || {};
    let containerEl = null;
    let inputEl = null;

    return {
      /**
       * REQUIRED: Render the custom node UI into the provided container
       * @param {HTMLDivElement} container - The container element to render into
       */
      renderFn: function (container) {
        containerEl = container;

        // Create a wrapper div with styling
        const wrapper = document.createElement('div');
        wrapper.style.cssText = 'padding: 16px; background: #f5f5f5; border-radius: 8px;';

        // Create label
        const label = document.createElement('label');
        label.style.cssText = 'display: block; margin-bottom: 8px; font-weight: 500; color: #333;';
        label.textContent = 'Select a color:';

        // Create color input
        inputEl = document.createElement('input');
        inputEl.type = 'color';
        inputEl.value = formData.selectedColor || '#3b82f6';
        inputEl.style.cssText = 'width: 100%; height: 50px; border: none; border-radius: 4px; cursor: pointer;';

        // Create display text
        const displayText = document.createElement('div');
        displayText.style.cssText = 'margin-top: 12px; padding: 8px; background: white; border-radius: 4px; font-family: monospace; color: #666;';
        displayText.textContent = 'Color: ' + inputEl.value;

        // Handle color change
        inputEl.addEventListener('change', function (e) {
          const newColor = e.target.value;
          displayText.textContent = 'Color: ' + newColor;

          // Update form data with the new color
          formData.selectedColor = newColor;
          options.updateData(formData);
        });

        // Handle input event for real-time preview
        inputEl.addEventListener('input', function (e) {
          displayText.textContent = 'Color: ' + e.target.value;
        });

        // Append elements to wrapper
        wrapper.appendChild(label);
        wrapper.appendChild(inputEl);
        wrapper.appendChild(displayText);

        // Append wrapper to container
        container.appendChild(wrapper);
      },

      /**
       * REQUIRED: Update the custom node when form data changes externally
       * @param {Record<string, unknown>} data - The entire form data object
       */
      loadDataFn: function (data) {
        formData = data;
        if (inputEl) {
          inputEl.value = data.selectedColor || '#3b82f6';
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
        // Validate that a color is selected
        if (!formData.selectedColor) {
          throw new Error('Please select a color');
        }
        return formData;
      },

      /**
       * OPTIONAL: Cleanup when the custom node is destroyed
       */
      onDestroyFn: function () {
        // Remove event listeners and cleanup
        if (inputEl) {
          inputEl.removeEventListener('change', null);
          inputEl.removeEventListener('input', null);
        }
        containerEl = null;
        inputEl = null;
      }
    };
  };
})();
