/* ==========================================================================
   Features Carousel - Hayden Creek Luxe Salon
   Supports multiple independent feature groups on a page
   ========================================================================== */

(function() {
  'use strict';

  // Configuration
  const PROGRESS_INTERVAL = 100; // ms between progress updates
  const PROGRESS_INCREMENT = 1;  // percentage per interval
  const TRANSITION_DELAY = 200;  // ms to wait after progress completes

  // Find all feature groups on the page
  const featureGroups = document.querySelectorAll('.features');

  // Exit if no features found
  if (featureGroups.length === 0) return;

  // Initialize each feature group independently
  featureGroups.forEach((group, groupIndex) => {
    initFeatureGroup(group, groupIndex);
  });

  /**
   * Initialize a single feature group
   */
  function initFeatureGroup(group, groupIndex) {
    // State for this group
    let currentFeature = 0;
    let progress = 0;
    let progressInterval = null;

    // DOM Elements for this group
    const featureItems = group.querySelectorAll('.features__item');
    const featureImages = group.querySelectorAll('.features__image');
    const progressBars = group.querySelectorAll('.features__progress-bar');

    // Exit if no items in this group
    if (featureItems.length === 0) return;

    /**
     * Initialize the features carousel for this group
     */
    function init() {
      // Set up click handlers
      featureItems.forEach((item, index) => {
        item.addEventListener('click', () => handleFeatureClick(index));
      });

      // Start the auto-progress
      startProgress();
    }

    /**
     * Handle click on a feature item
     */
    function handleFeatureClick(index) {
      if (index === currentFeature) return;

      setActiveFeature(index);
      resetProgress();
    }

    /**
     * Set the active feature
     */
    function setActiveFeature(index) {
      // Remove active class from all items
      featureItems.forEach(item => item.classList.remove('active'));
      featureImages.forEach(img => img.classList.remove('active'));

      // Add active class to current item
      featureItems[index].classList.add('active');
      featureImages[index].classList.add('active');

      // Update current feature
      currentFeature = index;
    }

    /**
     * Start the progress animation
     */
    function startProgress() {
      if (progressInterval) clearInterval(progressInterval);

      progressInterval = setInterval(() => {
        progress += PROGRESS_INCREMENT;

        // Update progress bar
        updateProgressBar();

        // Check if progress is complete
        if (progress >= 100) {
          clearInterval(progressInterval);

          setTimeout(() => {
            // Move to next feature
            const nextFeature = (currentFeature + 1) % featureItems.length;
            setActiveFeature(nextFeature);
            resetProgress();
          }, TRANSITION_DELAY);
        }
      }, PROGRESS_INTERVAL);
    }

    /**
     * Reset progress and restart
     */
    function resetProgress() {
      progress = 0;
      updateProgressBar();
      startProgress();
    }

    /**
     * Update the progress bar width
     */
    function updateProgressBar() {
      const activeProgressBar = featureItems[currentFeature].querySelector('.features__progress-bar');
      if (activeProgressBar) {
        activeProgressBar.style.width = `${progress}%`;
      }

      // Reset other progress bars
      progressBars.forEach((bar, index) => {
        if (index !== currentFeature) {
          bar.style.width = '0%';
        }
      });
    }

    // Initialize this group
    init();
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      featureGroups.forEach((group, groupIndex) => {
        initFeatureGroup(group, groupIndex);
      });
    });
  }
})();
