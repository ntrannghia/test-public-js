/**
 * Vue 3 Counter Custom Node
 * 
 * This is an example of a custom node built with Vue 3.
 * It demonstrates:
 * - Using Vue 3 to build the UI
 * - Managing component state with reactive()
 * - Receiving and updating form data
 * - Proper cleanup on destroy
 * 
 * Requirements:
 * - Vue 3 must be available globally (window.Vue)
 * 
 * Usage:
 * 1. Host this file on a web server
 * 2. Create a form schema with:
 *    {
 *      type: 'custom',
 *      customType: 'vue3-counter',
 *      codeUrl: 'https://your-domain.com/vue3-counter.js'
 *    }
 */

(function () {
  // Initialize global namespace if not exists
  window.__ERP_STUDIO_CUSTOM_NODES__ = window.__ERP_STUDIO_CUSTOM_NODES__ || {};

  // Register the custom node setup function
  window.__ERP_STUDIO_CUSTOM_NODES__['vue3-counter'] = function (options) {
    let app = null;
    let formData = Vue.reactive(options.data || {});

    // Vue component for the counter
    const CounterComponent = {
      template: `
        <div style="padding: 16px; background: #f5f5f5; border-radius: 8px;">
          <h3 style="margin: 0 0 16px 0; color: #333;">Counter</h3>
          
          <div style="background: white; padding: 16px; border-radius: 4px; margin-bottom: 16px; text-align: center;">
            <div style="font-size: 48px; font-weight: bold; color: #3b82f6; margin-bottom: 16px;">
              {{ formData.count || 0 }}
            </div>
            
            <div style="display: flex; gap: 8px; justify-content: center;">
              <button 
                @click="decrement"
                style="padding: 8px 16px; background: #ef4444; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 14px;"
              >
                - Decrease
              </button>
              
              <button 
                @click="reset"
                style="padding: 8px 16px; background: #6b7280; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 14px;"
              >
                Reset
              </button>
              
              <button 
                @click="increment"
                style="padding: 8px 16px; background: #10b981; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 14px;"
              >
                + Increase
              </button>
            </div>
          </div>
          
          <div style="background: white; padding: 12px; border-radius: 4px; font-size: 12px; color: #666;">
            <div>Total increments: {{ formData.totalIncrements || 0 }}</div>
            <div>Total decrements: {{ formData.totalDecrements || 0 }}</div>
          </div>
        </div>
      `,
      setup() {
        const increment = () => {
          formData.count = (formData.count || 0) + 1;
          formData.totalIncrements = (formData.totalIncrements || 0) + 1;
          options.updateData({ ...formData });
        };

        const decrement = () => {
          formData.count = (formData.count || 0) - 1;
          formData.totalDecrements = (formData.totalDecrements || 0) + 1;
          options.updateData({ ...formData });
        };

        const reset = () => {
          formData.count = 0;
          formData.totalIncrements = 0;
          formData.totalDecrements = 0;
          options.updateData({ ...formData });
        };

        return {
          formData,
          increment,
          decrement,
          reset
        };
      }
    };

    return {
      /**
       * REQUIRED: Render the custom node UI into the provided container
       * @param {HTMLDivElement} container - The container element to render into
       */
      renderFn: function (container) {
        app = Vue.createApp(CounterComponent);
        app.mount(container);
      },

      /**
       * REQUIRED: Update the custom node when form data changes externally
       * @param {Record<string, unknown>} data - The entire form data object
       */
      loadDataFn: function (data) {
        Object.assign(formData, data);
      },

      /**
       * OPTIONAL: Read current data from the custom node
       * @returns {Record<string, unknown>} The current form data
       */
      readDataFn: function () {
        return { ...formData };
      },

      /**
       * OPTIONAL: Called before form save - use for validation
       * @returns {Record<string, unknown>} The data to save
       */
      onSaveFn: function () {
        // Validate that counter has been used
        const totalActions = (formData.totalIncrements || 0) + (formData.totalDecrements || 0);
        if (totalActions === 0) {
          throw new Error('Please use the counter before saving');
        }
        return { ...formData };
      },

      /**
       * OPTIONAL: Cleanup when the custom node is destroyed
       */
      onDestroyFn: function () {
        if (app) {
          app.unmount();
          app = null;
        }
      }
    };
  };
})();
