/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function(height) {

    let n = height.length;
    let left = [];
    let right = [];
    let sum = 0;

    // Left max array
    let max1 = height[0];
    left[0] = height[0];

    for (let i = 1; i < n; i++) {
        max1 = Math.max(height[i], max1);
        left[i] = max1;
    }

    // Right max array
    let max2 = height[n - 1];
    right[n - 1] = height[n - 1];

    for (let i = n - 2; i >= 0; i--) {
        max2 = Math.max(height[i], max2);
        right[i] = max2;
    }

    // Calculate trapped water
    for (let i = 0; i < n; i++) {
        sum += Math.min(left[i], right[i]) - height[i];
    }

    return sum;
};
