/**
 * Abstract base class for animation strategies. [Script]
 * @author heckster_phoenix
 * @version 1.0.0
 * @license MIT
 * 
 * Discord: heckster_phoenix
 * GitHub: https://github.com/hecksterPX
 */

class AnimationStrategy {
  /**
   * Applies the animation to the given frame, colors, and name.
   * @param {number} frame - The current animation frame.
   * @param {string[]} colors - Array of color codes (e.g., ['§a', '§2']).
   * @param {string} name - The text to animate.
   * @returns {string} The animated text.
   */
  apply(frame, colors, name) {
    throw new Error("Method not implemented.");
  }
}

/**
 * Strategy for blinking animation: cycles through colors for the entire name.
 */
class BlinkStrategy extends AnimationStrategy {
  apply(frame, colors, name) {
    const color = colors[frame % colors.length];
    return `${color}§l${name}§r`;
  }
}

/**
 * Strategy for wave animation: inserts color codes at specific positions to create a wave effect.
 */
class WaveStrategy extends AnimationStrategy {
  apply(frame, colors, name) {
    const letters = name.split('');
    const index = frame % letters.length;
    // Insert colors at positions to simulate a wave. Note: splicing changes array length, so order matters.
    letters.splice(index, 0, colors[2 % colors.length]);
    letters.splice(index + 2, 0, colors[1 % colors.length]); // Adjusted index after first splice
    letters.splice(index + 4, 0, colors[0 % colors.length]); // Adjusted further
    if (index !== 0) letters.splice(index - 1, 0, colors[1 % colors.length]);
    return `§l${colors[0 % colors.length]}${letters.join('')}§r`;
  }
}

/**
 * Strategy for shine animation: applies cycling colors to each letter.
 */
class ShineStrategy extends AnimationStrategy {
  apply(frame, colors, name) {
    const letters = name.split('');
    return `§l` + letters.map((letter, i) => {
      const color = colors[(i + frame) % colors.length];
      return `${color}${letter}`;
    }).join('') + `§r`;
  }
}

/**
 * Strategy for no animation: just bold text.
 */
class NoAnimationStrategy extends AnimationStrategy {
  apply(frame, colors, name) {
    return `§l${name}§r`; // Example Name
  }
}

exports = {
AnimationStrategy, BlinkStrategy,
 WaveStrategy, ShineStrategy,
 NoAnimationStrategy }; // Exports for use in another modules.